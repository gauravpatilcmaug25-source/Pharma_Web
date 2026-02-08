import React, { useState, useEffect } from "react";
import { Container, Row, Col, Button, Alert } from "react-bootstrap";
import { useParams, Link } from "react-router-dom";
import { getOrderById, downloadInvoice } from "../Api/orderApi";

export function OrderSummaryPage() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    loadOrder();
  }, [orderId]);

  async function loadOrder() {
    try {
      const data = await getOrderById(orderId);
      setOrder(data);
    } catch (err) {
      setError("Failed to load order");
    }
  }

  async function handleDownloadInvoice() {
    try {
      setDownloading(true);
      const blob = await downloadInvoice(orderId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `invoice-${orderId}.pdf`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError("Failed to download invoice");
    } finally {
      setDownloading(false);
    }
  }

  if (!order) return <Container className="py-5">Loading...</Container>;

  return (
    <Container className="py-5">
      <h1 className="mb-4">Order Confirmation</h1>
      {error && <Alert variant="danger">{error}</Alert>}

      <Row>
        <Col md={8}>
          <div className="card p-4 mb-4">
            <h5>Order #{order.id}</h5>
            <p className="text-muted">Order Date: {new Date(order.createdAt).toLocaleDateString()}</p>
            <hr />
            <h6>Items:</h6>
            {order.items?.map((item) => (
              <div key={item.id} className="d-flex justify-content-between mb-2">
                <span>{item.product.name} x {item.quantity}</span>
                <span>₹{item.product.price * item.quantity}</span>
              </div>
            ))}
            <hr />
            <div className="d-flex justify-content-between fw-bold">
              <span>Total:</span>
              <span>₹{order.totalAmount}</span>
            </div>
          </div>

          <div className="card p-4">
            <h5>Shipping Address</h5>
            <p>{order.shippingAddress}</p>
            <p>{order.city}, {order.pincode}</p>
            <p>Phone: {order.phone}</p>
          </div>
        </Col>

        <Col md={4}>
          <div className="card p-4">
            <h5>Order Status</h5>
            <p className="badge bg-success fs-6">{order.status}</p>
            <hr />
            <Button variant="secondary" className="w-100 mb-2" onClick={handleDownloadInvoice} disabled={downloading}>
              {downloading ? "Downloading..." : "📥 Download Invoice"}
            </Button>
            <Link to="/" className="btn btn-secondary w-100">Continue Shopping</Link>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
