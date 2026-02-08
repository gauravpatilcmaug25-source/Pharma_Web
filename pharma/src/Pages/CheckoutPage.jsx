import React, { useState, useEffect } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { getCart, clearCart } from "../Api/cartApi";
import { placeOrder } from "../Api/orderApi";
import { isLoggedIn, getUser } from "../Api/authApi";
import { createRazorpayOrder, initializeRazorpay, verifyPayment } from "../Api/razorpayApi";
import { FaCreditCard } from "react-icons/fa";

export function CheckoutPage() {
  const [cart, setCart] = useState({ items: [] });
  const [cartLoading, setCartLoading] = useState(true);
  const [formData, setFormData] = useState({ address: "", city: "", pincode: "", phone: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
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
      setCartLoading(true);
      const data = await getCart();
      setCart(data || { items: [] });
    } catch (err) {
      setError("Failed to load cart");
      setCart({ items: [] });
    } finally {
      setCartLoading(false);
    }
  }

  async function handlePayment(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const user = getUser();
      if (!user) {
        throw new Error("Please login to continue");
      }

      // Create Razorpay order
      const razorpayOrder = await createRazorpayOrder(total);

      // Initialize Razorpay payment
      const paymentResponse = await initializeRazorpay({
        key: "rzp_test_RmvGGUIDa2HEnj",
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: "Pharma Store",
        description: "Medicine Purchase",
        order_id: razorpayOrder.id,
        prefill: {
          name: user.email,
          email: user.email,
          contact: formData.phone,
        },
        theme: {
          color: "#667eea",
        },
      });

      // Verify payment
      await verifyPayment({
        razorpay_order_id: paymentResponse.razorpay_order_id,
        razorpay_payment_id: paymentResponse.razorpay_payment_id,
        razorpay_signature: paymentResponse.razorpay_signature,
      });

      // Place order after successful payment
      const orderResponse = await placeOrder({
        shippingAddress: formData.address,
        city: formData.city,
        pincode: formData.pincode,
        phone: formData.phone,
        paymentId: paymentResponse.razorpay_payment_id,
      });

      // Clear cart after successful order
      try {
        await clearCart();
      } catch (clearError) {
        console.log('Cart already cleared or empty');
      }
      window.dispatchEvent(new Event('cartUpdated'));
      
      navigate('/order-history');
    } catch (err) {
      console.error('Payment error:', err);
      setError(err.message || "Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (cartLoading) return <Container className="py-5">Loading cart...</Container>;

  if (!cart.items || cart.items.length === 0) {
    return (
      <Container className="py-5">
        <Alert variant="info">Your cart is empty. <a href="/">Continue shopping</a></Alert>
      </Container>
    );
  }

  const total = cart.total || cart.items?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0;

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
          <h1 className="display-5 fw-bold mb-2">Secure Checkout</h1>
          <p className="lead mb-0">Complete your purchase safely</p>
        </div>
      </div>

      <Container className="py-5">
        {error && <Alert variant="danger">{error}</Alert>}

      <Row>
        <Col md={8}>
          <div className="card p-4 mb-4">
            <h5>Shipping Address</h5>
            <Form onSubmit={handlePayment}>
              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control type="text" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} required />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>City</Form.Label>
                <Form.Control type="text" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} required />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Pincode</Form.Label>
                <Form.Control type="text" value={formData.pincode} onChange={(e) => setFormData({ ...formData, pincode: e.target.value })} required />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Phone</Form.Label>
                <Form.Control type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
              </Form.Group>
              <Button 
                type="submit" 
                className="w-100 d-flex align-items-center justify-content-center" 
                disabled={loading}
                style={{
                  backgroundColor: '#667eea',
                  border: 'none',
                  color: 'white'
                }}
              >
                <FaCreditCard className="me-2" />
                {loading ? "Processing..." : `Pay ₹${total} using Razorpay`}
              </Button>
            </Form>
          </div>
        </Col>

        <Col md={4}>
          <div className="card p-4">
            <h5>Order Summary</h5>
            <hr />
            {cart.items?.map((item) => (
              <div key={item.itemId} className="d-flex justify-content-between mb-2 small">
                <span>{item.productName} x {item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
            <hr />
            <div className="d-flex justify-content-between fw-bold">
              <span>Total:</span>
              <span>₹{total}</span>
            </div>
          </div>
        </Col>
      </Row>
      </Container>
    </>
  );
}
