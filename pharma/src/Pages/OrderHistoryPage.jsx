import React, { useState, useEffect } from "react";
import { Container, Table, Button, Alert } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import { getAllOrders, downloadInvoice } from "../Api/orderApi";
import { getUser } from "../Api/authApi";
import { FaHistory } from "react-icons/fa";

export function OrderHistoryPage() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const user = getUser();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    loadOrders();
  }, []);

  async function loadOrders() {
    try {
      const data = await getAllOrders();

      // Frontend Workaround: Filter orders based on IDs stored in localStorage
      // This is necessary because the backend does not return user info in the order list
      if (user && user.email) {
        const storageKey = `orders_${user.email}`;
        const myOrderIds = JSON.parse(localStorage.getItem(storageKey) || "[]");

        // Filter: Show order if its ID is in our local list
        const userOrders = data.filter(order => myOrderIds.includes(order.id));
        setOrders(userOrders);
      } else {
        setOrders([]);
      }
    } catch (err) {
      setError("Failed to load orders");
    }
  }

  async function handleDownloadInvoice(orderId) {
    try {
      const blob = await downloadInvoice(orderId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `invoice-${orderId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      setError("Failed to download invoice");
    }
  }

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
          <h1 className="display-5 fw-bold mb-2">Order History</h1>
          <p className="lead mb-0">Track your past purchases</p>
        </div>
      </div>

      <Container className="py-5">
        {error && <Alert variant="danger">{error}</Alert>}

      {orders.length === 0 ? (
        <Alert variant="info">No orders yet. <Link to="/">Start shopping</Link></Alert>
      ) : (
        <Table striped bordered>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{new Date(order.orderDate || order.createdAt).toLocaleDateString()}</td>
                <td>₹{order.totalAmount}</td>
                <td><span className="badge bg-success">{order.status}</span></td>
                <td>
                  <Button variant="secondary" size="sm" onClick={() => handleDownloadInvoice(order.id)}>Download Invoice</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
      </Container>
    </>
  );
}
