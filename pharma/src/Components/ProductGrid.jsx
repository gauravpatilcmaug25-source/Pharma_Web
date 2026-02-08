import React from "react";
import { Card, Button, Row, Col } from "react-bootstrap";

export function ProductGrid({ products }) {
  return (
    <Row>
      {products.map((p) => (
        <Col key={p.id} xs={12} md={6} lg={4} className="mb-4">
          <Card>
            <Card.Img
              variant="top"
              src={(() => {
                const url = p.imageUrl;
                if (url && url.includes('via.placeholder.com') && url.includes('text=')) {
                  const filename = url.split('text=')[1];
                  return `/uploads/${filename}`;
                }
                return url;
              })()}
              style={{ height: "180px", objectFit: "contain" }}
            />
            <Card.Body>
              <Card.Title>{p.name}</Card.Title>
              <Card.Text>₹{p.price}</Card.Text>
              <Button variant="secondary">Add to Cart</Button>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}
