import React, { useState, useEffect } from "react";
import { Container, Row, Col, Button, Alert, Badge } from "react-bootstrap";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getProduct } from "../Api/productApi";
import { addToCart } from "../Api/cartApi";
import { getUser, isLoggedIn } from "../Api/authApi";


export function ProductDetailsPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const navigate = useNavigate();

  useEffect(() => {
    loadProduct();
  }, [productId]);

  async function loadProduct() {
    try {
      const data = await getProduct(productId);
      setProduct(data);
    } catch (err) {
      console.error("Error loading product");
    }
  }

  async function handleAddToCart() {
    if (!isLoggedIn()) {
      navigate("/login");
      return;
    }

    try {
      await addToCart(product.id, quantity);
      setMessageType("success");
      setMessage("✓ Added to cart!");
      setTimeout(() => setMessage(""), 2000);
      window.dispatchEvent(new Event('cartUpdated'));
    } catch (err) {
      setMessageType("danger");
      setMessage("✗ Failed to add to cart. Please try again.");
      console.error("Add to cart error:", err);
    }
  }

  if (!product) return <Container className="py-5">Loading...</Container>;

  return (
    <Container className="py-5">
      <Link to="/" className="text-decoration-none mb-3 d-inline-block">← Back</Link>

      <Row className="mt-4">
        <Col md={6} className="mb-4">
          <img
            src={product.imageUrl?.startsWith('/') ? `http://localhost:8080${product.imageUrl}` : (product.imageUrl?.startsWith('http') ? product.imageUrl : `http://localhost:8080/uploads/${product.imageUrl}`) || 'https://via.placeholder.com/500x500?text=No+Image'}
            alt={product.name}
            className="img-fluid rounded"
            style={{ width: "100%", maxHeight: "500px", objectFit: "cover" }}
            onError={(e) => { e.target.src = 'https://via.placeholder.com/500x500?text=No+Image'; }}
          />
        </Col>

        <Col md={6}>
          <h1 className="mb-3">{product.name}</h1>
          <h3 className="text-secondary mb-4">₹{product.price}</h3>
          <div className="mb-4">
            {product.stock > 0 ? (
              <Badge bg="success" className="fs-6">In Stock ({product.stock})</Badge>
            ) : (
              <Badge bg="danger" className="fs-6">Out of Stock</Badge>
            )}
          </div>
          <div className="mb-4">
            <h5>Description</h5>
            <p className="text-muted">{product.description}</p>
          </div>
          {message && <Alert variant={messageType}>{message}</Alert>}
          <div className="mb-3">
            <label className="me-2">Quantity:</label>
            <input type="number" min="1" max={product.stock} value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value))} style={{ width: "60px" }} />
          </div>
          <Button variant="secondary" size="lg" disabled={product.stock === 0} onClick={handleAddToCart} className="w-100 mb-3">🛒 Add to Cart</Button>
          <Button variant="outline-secondary" size="lg" disabled={product.stock === 0} className="w-100">Buy Now</Button>
        </Col>
      </Row>
    </Container>
  );
}
