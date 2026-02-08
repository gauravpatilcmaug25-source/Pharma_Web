import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { CategoryCard } from "../components/CategoryCard";
import { categories } from "../data/mockData";

// CategoriesPage displays all available product categories
// Users can click on a category to view products in that category
export function CategoriesPage() {
  return (
    <Container className="py-5">
      {/* Page heading */}
      <h1 className="mb-4">Shop by Category</h1>
      
      {/* Categories grid - 3 columns on desktop, 2 on tablet, 1 on mobile */}
      <Row className="g-4">
        {categories.map((category) => (
          <Col key={category.id} md={4} sm={6} xs={12}>
            <CategoryCard category={category} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
