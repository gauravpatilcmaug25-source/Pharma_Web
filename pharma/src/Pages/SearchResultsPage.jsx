import React, { useState, useEffect } from "react";
import { Container, Row, Col, Alert } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import { ProductCard } from "../Components/ProductCard";
import { searchProducts } from "../Api/productApi";

export function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    searchProducts(query).then(products => {
      setResults(products || []);
    }).catch(err => {
      console.error('Search error:', err);
      setResults([]);
    });
  }, [query]);

  return (
    <Container className="py-5">
      <h1 className="mb-4">Search Results for "<strong>{query}</strong>"</h1>

      {!query.trim() && <Alert variant="info">Please enter a search term</Alert>}

      {query.trim() && results.length === 0 && (
        <Alert variant="warning">No products found matching your search.</Alert>
      )}

      {results.length > 0 && (
        <>
          <p className="text-muted mb-4">Found {results.length} product(s)</p>
          <Row className="g-4">
            {results.map((product) => (
              <Col key={product.id} lg={3} md={6} sm={6} xs={12}>
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
        </>
      )}
    </Container>
  );
}
