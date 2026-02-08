import React from "react";
import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";

// CategoryCard component displays a single category with icon and name
// Props:
//   - category: object with id, name, slug, and icon
//   - onClick: callback function when category is clicked
export function CategoryCard({ category, onClick }) {
  return (
    <Link
      to={`/products/${category.slug}`}
      className="text-decoration-none"
      onClick={onClick}
    >
      <Card className="h-100 text-center border-0 shadow-sm hover-card">
        <Card.Body className="py-4">
          {/* Display category icon */}
          <div className="fs-1 mb-3">{category.icon}</div>
          {/* Display category name */}
          <Card.Title className="fs-6">{category.name}</Card.Title>
        </Card.Body>
      </Card>
    </Link>
  );
}
