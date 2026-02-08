import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, Alert } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { getUser, logout } from "../Api/authApi";
import { getOrderHistory } from "../Api/orderApi";

export function CustomerDashboard() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const user = getUser();
  console.log("Dashboard Render - User:", user);

  // Prevent rendering if not logged in
  if (!user) {
    return null;
  }

  useEffect(() => {
    if (!user || user.role !== "CUSTOMER") {
      navigate("/login");
      return;
    }
    loadOrders();
  }, []);

  async function loadOrders() {
    try {
      const data = await getOrderHistory();
      // Filter orders to only show those belonging to the current user
      // Backend returns all orders, so we must filter on frontend
      const userOrders = data.filter(order => order.customer?.email === user?.email);
      setOrders(userOrders);
    } catch (err) {
      setError("Failed to load orders");
    }
  }

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <Container className="py-5">
      <Row className="mb-5">
        <Col>
          <h1>Welcome, {user?.email}</h1>
          <p className="text-muted">Customer Dashboard</p>
        </Col>
        <Col className="text-end">
          <Button variant="danger" onClick={handleLogout}>Logout</Button>
        </Col>
      </Row>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="mb-5">
        <Col md={3}>
          <Card className="text-center p-4 shadow-sm">
            <h5>Total Orders</h5>
            <h2 className="text-secondary">{orders.length}</h2>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center p-4 shadow-sm">
            <h5>Total Spent</h5>
            <h2 className="text-success">₹{orders.reduce((sum, o) => sum + o.totalAmount, 0)}</h2>
          </Card>
        </Col>
        <Col md={6}>
          <Link to="/" className="btn btn-secondary btn-lg w-100">🛍️ Continue Shopping</Link>
        </Col>
      </Row>

      <Row>
        <Col>
          <h3 className="mb-4">Recent Orders</h3>
          {orders.length === 0 ? (
            <Alert variant="info">No orders yet. <Link to="/">Start shopping</Link></Alert>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped">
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
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td>₹{order.totalAmount}</td>
                      <td><span className="badge bg-success">{order.status}</span></td>
                      <td>
                        <Link to={`/order-summary/${order.id}`} className="btn btn-sm btn-secondary">View</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
}
