import React from "react";
import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";

export function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="text-decoration-none">
      <Card className="h-100 shadow-sm border-0 product-card" style={{ transition: "transform 0.3s, box-shadow 0.3s" }} onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.15)"; }} onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)"; }}>
        <div style={{ height: "150px", overflow: "hidden", backgroundColor: "#f8f9fa" }}>
          <Card.Img
            variant="top"
            src={product.imageUrl?.startsWith('/') ? `http://localhost:8080${product.imageUrl}` : (product.imageUrl?.startsWith('http') ? product.imageUrl : `http://localhost:8080/uploads/${product.imageUrl}`) || 'https://via.placeholder.com/150x150?text=No+Image'}
            alt={product.name}
            style={{ height: "100%", objectFit: "cover" }}
            onError={(e) => { e.target.src = 'https://via.placeholder.com/150x150?text=No+Image'; }}
          />
        </div>
        <Card.Body className="p-3">
          <Card.Title className="fs-6 mb-2 text-truncate" style={{ fontWeight: "600" }}>{product.name}</Card.Title>
          <Card.Text className="text-muted small mb-2" style={{ height: "30px", overflow: "hidden" }}>{product.description.substring(0, 40)}...</Card.Text>
          <div className="d-flex justify-content-between align-items-center">
            <span className="fw-bold fs-6" style={{color: '#667eea'}}>₹{product.price}</span>
            <span className="badge bg-success">Stock: {product.stock}</span>
          </div>
        </Card.Body>
      </Card>
    </Link>
  );
}
