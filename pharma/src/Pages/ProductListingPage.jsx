import React, { useMemo } from "react";
import { Container, Row, Col, Alert } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { ProductCard } from "../Components/ProductCard";
import { categories } from "../data/mockData";
import { getProductsByCategory } from "../Api/productApi";

// ProductListingPage displays all products for a selected category
// Uses URL parameter to determine which category to display
export function ProductListingPage() {
  const { categorySlug } = useParams();
  const [categoryProducts, setCategoryProducts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  const category = useMemo(
    () => categories.find((cat) => cat.slug === categorySlug),
    [categorySlug]
  );

  React.useEffect(() => {
    if (category) {
      loadCategoryProducts();
    }
  }, [categorySlug]);

  async function loadCategoryProducts() {
    try {
      setLoading(true);
      const categoryName = categorySlug.toUpperCase().replace(/-/g, '_');
      const data = await getProductsByCategory(categoryName);
      setCategoryProducts(data || []);
    } catch (err) {
      console.error('Error loading category products:', err);
      setCategoryProducts([]);
    } finally {
      setLoading(false);
    }
  }

  // Show message if category not found
  if (!category) {
    return (
      <Container className="py-5">
        <Alert variant="warning">Category not found</Alert>
      </Container>
    );
  }

  if (loading) {
    return (
      <Container className="py-5">
        <p>Loading products...</p>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <div className="mb-4">
        <h1>
          {category?.icon} {category?.name}
        </h1>
        <p className="text-muted">
          Showing {categoryProducts.length} products
        </p>
      </div>

      {categoryProducts.length === 0 ? (
        <Alert variant="info">No products found in this category</Alert>
      ) : (
        <Row className="g-4">
          {categoryProducts.map((product) => (
            <Col key={product.id} lg={3} md={6} sm={6} xs={12}>
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}
