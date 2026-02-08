import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Alert, InputGroup } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../Api/authApi";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await login({ email, password });
      console.log("Login result:", result);
      
      setTimeout(() => {
        if (result.role === "ADMIN") {
          navigate("/admin");
        } else {
          navigate("/dashboard");
        }
      }, 500);
    } catch (err) {
      setError(err.message);
      setLoading(false);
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
          <h1 className="display-4 fw-bold mb-3">Welcome Back</h1>
          <p className="fs-5" style={{ opacity: 0.9 }}>
            Sign in to your account to continue shopping
          </p>
        </Container>
      </div>

      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={6}>
            <div className="card shadow-sm border-0" style={{ borderRadius: "15px" }}>
              <div className="card-body p-5">
                <h2 className="mb-4 text-center fw-bold">Login</h2>
                <p className="text-center text-muted mb-4">
                   Enter your credentials to login
                </p>
                {error && <Alert variant="danger" style={{ borderRadius: "10px" }}>{error}</Alert>}
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold">Email</Form.Label>
                    <Form.Control 
                      type="email" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)} 
                      placeholder="Enter your email" 
                      required 
                      style={{ borderRadius: "8px", border: "2px solid #e0e0e0", padding: "12px" }}
                    />
                  </Form.Group>
                  <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold">Password</Form.Label>
                    <InputGroup>
                      <Form.Control 
                        type={showPassword ? "text" : "password"} 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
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
                    disabled={loading}
                    style={{
                      borderRadius: "8px",
                      fontSize: "16px",
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      border: "none"
                    }}
                  >
                    {loading ? "Logging in..." : "Login"}
                  </Button>
                </Form>
                <p className="text-center">Don't have an account? <Link to="/signup" style={{ color: "#667eea", textDecoration: "none", fontWeight: "600" }}>Sign up</Link></p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
