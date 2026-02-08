import React from "react";
import { Card, Row, Col } from "react-bootstrap";
import { categories } from "../categories";

export function CategoryCards({ onSelectCategory }) {
  return (
    <Row className="mb-4">
      {categories.map((cat) => (
        <Col key={cat} xs={6} md={3} lg={2}>
          <Card
            className="text-center mb-3 p-2"
            style={{ cursor: "pointer" }}
            onClick={() => onSelectCategory(cat)}
          >
            <Card.Body>
              <Card.Title style={{ fontSize: "14px" }}>
                {cat.replace(/_/g, " ")}
              </Card.Title>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}
