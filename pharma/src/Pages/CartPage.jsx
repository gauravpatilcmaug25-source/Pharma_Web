import React, { useState, useEffect } from "react";
import { Container, Row, Col, Table, Button, Alert } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { getCart, removeFromCart, updateCartItem } from "../Api/cartApi";
import { isLoggedIn } from "../Api/authApi";
import { FaShoppingCart } from "react-icons/fa";

export function CartPage() {
  const [cart, setCart] = useState({ items: [] });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/login");
      return;
    }
    loadCart();
  }, []);

  async function loadCart() {
    try {
      setLoading(true);
      const data = await getCart();
      console.log('Cart data:', data);
      setCart(data || { items: [] });
    } catch (err) {
      console.error('Cart load error:', err);
      setError("Failed to load cart: " + err.message);
      setCart({ items: [] });
    } finally {
      setLoading(false);
    }
  }

  async function handleRemove(itemId) {
    // Optimistic update - remove from UI immediately
    setCart(prevCart => ({
      ...prevCart,
      items: prevCart.items?.filter(item => item.itemId !== itemId) || []
    }));
    
    try {
      await removeFromCart(itemId);
    } catch (err) {
      console.log('Remove item:', err.message);
    }
    
    window.dispatchEvent(new Event('cartUpdated'));
  }

  async function handleUpdateQuantity(itemId, quantity) {
    if (quantity <= 0) {
      await handleRemove(itemId);
      return;
    }
    
    // Optimistic update - update UI immediately
    setCart(prevCart => ({
      ...prevCart,
      items: prevCart.items?.map(item => 
        item.itemId === itemId ? { ...item, quantity } : item
      ) || []
    }));
    
    try {
      await updateCartItem(itemId, quantity);
    } catch (err) {
      console.log('Update quantity:', err.message);
    }
    
    window.dispatchEvent(new Event('cartUpdated'));
  }

  if (loading) return <Container className="py-5"><p>Loading cart...</p></Container>;

  const total = cart.total || cart.items?.reduce((sum, item) => {
    const price = parseFloat(item.price || 0);
    const quantity = parseInt(item.quantity || 0);
    return sum + (price * quantity);
  }, 0) || 0;

  return (
    <>
      {/* Hero Section */}
      <div 
        className="d-flex align-items-center justify-content-center text-white text-center"
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          minHeight: '200px'
        }}
      >
        <div>
          <h1 className="display-5 fw-bold mb-2">Shopping Cart</h1>
          <p className="lead mb-0">Review your selected items</p>
        </div>
      </div>

      <Container className="py-5">
        {error && <Alert variant="danger" onClose={() => setError("")} dismissible>{error}</Alert>}

      {!cart.items || cart.items.length === 0 ? (
        <Alert variant="info">Your cart is empty. <Link to="/">Continue shopping</Link></Alert>
      ) : (
        <Row>
          <Col md={8}>
            <Table striped bordered>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cart.items.map((item) => (
                  <tr key={item.itemId}>
                    <td>{item.productName || 'Unknown Product'}</td>
                    <td>₹{parseFloat(item.price || 0).toFixed(2)}</td>
                    <td>
                      <input type="number" min="1" value={item.quantity} onChange={(e) => handleUpdateQuantity(item.itemId, parseInt(e.target.value))} style={{ width: "60px" }} />
                    </td>
                    <td>₹{(parseFloat(item.price || 0) * parseInt(item.quantity || 0)).toFixed(2)}</td>
                    <td>
                      <Button variant="danger" size="sm" onClick={() => handleRemove(item.itemId)}>Remove</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Col>
          <Col md={4}>
            <div className="card p-4">
              <h5>Order Summary</h5>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <span>Subtotal:</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-4 fw-bold">
                <span>Total:</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              <Button variant="secondary" className="w-100" onClick={() => window.location.href = '/checkout'}>Proceed to Checkout</Button>
            </div>
          </Col>
        </Row>
      )}
      </Container>
    </>
  );
}
