import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Alert, InputGroup } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import { signup } from "../Api/authApi";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export function SignupPage() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await signup(formData);
      setSuccess("Signup successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      {/* Hero Section */}
      <div style={{ 
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
        padding: "60px 0",
        textAlign: "center"
      }}>
        <Container>
          <h1 className="display-4 fw-bold mb-3">Join Us Today</h1>
          <p className="fs-5" style={{ opacity: 0.9 }}>
            Create your account and start your healthcare journey
          </p>
        </Container>
      </div>

      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={6}>
            <div className="card shadow-sm border-0" style={{ borderRadius: "15px" }}>
              <div className="card-body p-5">
                <h2 className="mb-4 text-center fw-bold">Sign Up</h2>
                {error && <Alert variant="danger" style={{ borderRadius: "10px" }}>{error}</Alert>}
                {success && <Alert variant="success" style={{ borderRadius: "10px" }}>{success}</Alert>}
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold">Name</Form.Label>
                    <Form.Control 
                      type="text" 
                      value={formData.name} 
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                      required 
                      style={{ borderRadius: "8px", border: "2px solid #e0e0e0", padding: "12px" }}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold">Email</Form.Label>
                    <Form.Control 
                      type="email" 
                      value={formData.email} 
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                      required 
                      style={{ borderRadius: "8px", border: "2px solid #e0e0e0", padding: "12px" }}
                    />
                  </Form.Group>
                  <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold">Password</Form.Label>
                    <InputGroup>
                      <Form.Control 
                        type={showPassword ? "text" : "password"} 
                        value={formData.password} 
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })} 
                        placeholder="Enter your password"
                        required 
                        style={{ borderRadius: "8px 0 0 8px", border: "2px solid #e0e0e0", padding: "12px" }}
                      />
                      <Button 
                        variant="outline-secondary" 
                        onClick={() => setShowPassword(!showPassword)}
                        style={{ borderRadius: "0 8px 8px 0", border: "2px solid #e0e0e0", borderLeft: "none" }}
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </Button>
                    </InputGroup>
                  </Form.Group>
                  <Button 
                    type="submit" 
                    className="w-100 mb-3 py-2 fw-bold"
                    style={{
                      borderRadius: "8px",
                      fontSize: "16px",
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      border: "none"
                    }}
                  >
                    Sign Up
                  </Button>
                </Form>
                <p className="text-center">Already have an account? <Link to="/login" style={{ color: "#667eea", textDecoration: "none", fontWeight: "600" }}>Login</Link></p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
