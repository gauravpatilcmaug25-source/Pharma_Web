import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Alert, Card } from "react-bootstrap";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaPaperPlane, FaLightbulb } from "react-icons/fa";

export function ContactUsPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitting(false);
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  }

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: "Phone",
      content: "+91 9322015309",
      link: "tel:+911234567890",
      color: "#007bff"
    },
    {
      icon: <FaEnvelope />,
      title: "Email",
      content: "pharmastore@support.com",
      link: "mailto:support@pharmastore.com",
      color: "#49925aff"
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Address",
      content: "Bhakti Shakti Stop, PCMC, Pune, India",
      link: "#",
      color: "#dc3545"
    },
    {
      icon: <FaClock />,
      title: "Working Hours",
      content: "Monday - Sunday: 9:00 AM - 10:00 PM",
      link: "#",
      color: "#ffc107"
    }
  ];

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
          <h1 className="display-4 fw-bold mb-3">Contact Us</h1>
          <p className="fs-5" style={{ opacity: 0.9 }}>
            Have questions? We'd love to hear from you. Get in touch with us anytime.
          </p>
        </Container>
      </div>

      <Container className="py-5">
        <Row className="g-4">
          {/* Contact Information Cards */}
          <Col md={4}>
            <div className="mb-4">
              <h3 className="fw-bold mb-4">Get in Touch</h3>
              <p className="text-muted mb-4">
                We're here to help! Reach out to us through any of the following channels.
              </p>
            </div>
            
            {contactInfo.map((info, index) => (
              <Card 
                key={index} 
                className="mb-3 shadow-sm border-0" 
                style={{ 
                  borderRadius: "12px",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  cursor: "pointer"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateX(5px)";
                  e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateX(0)";
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
                }}
              >
                <Card.Body className="p-3">
                  <div className="d-flex align-items-center">
                    <div 
                      style={{ 
                        fontSize: "32px", 
                        marginRight: "15px",
                        width: "50px",
                        height: "50px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "10px",
                        backgroundColor: `${info.color}20`
                      }}
                    >
                      {info.icon}
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">{info.title}</h6>
                      {info.link !== "#" ? (
                        <a 
                          href={info.link} 
                          className="text-decoration-none text-muted"
                          style={{ fontSize: "14px" }}
                        >
                          {info.content}
                        </a>
                      ) : (
                        <p className="text-muted mb-0" style={{ fontSize: "14px" }}>{info.content}</p>
                      )}
                    </div>
                  </div>
                </Card.Body>
              </Card>
            ))}

            {/* Social Media Section */}
            <Card className="mt-4 shadow-sm border-0" style={{ borderRadius: "12px", backgroundColor: "#e3f2fd" }}>
              <Card.Body className="p-4 text-center">
                <h6 className="fw-bold mb-3">Follow Us</h6>
                <div className="d-flex justify-content-center gap-3">
                  <a href="#" style={{ fontSize: "24px", cursor: "pointer", color: "#1877f2" }}><FaFacebookF /></a>
                  <a href="#" style={{ fontSize: "24px", cursor: "pointer", color: "#e4405f" }}><FaInstagram /></a>
                  <a href="#" style={{ fontSize: "24px", cursor: "pointer", color: "#1da1f2" }}><FaTwitter /></a>
                  <a href="#" style={{ fontSize: "24px", cursor: "pointer", color: "#0077b5" }}><FaLinkedinIn /></a>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Contact Form */}
          <Col md={8}>
            <Card className="shadow-sm border-0" style={{ borderRadius: "15px" }}>
              <Card.Body className="p-4">
                <h3 className="fw-bold mb-4">Send us a Message</h3>
                
                {submitted && (
                  <Alert variant="success" className="mb-4" style={{ borderRadius: "10px" }}>
                    <strong>✓ Thank you!</strong> We've received your message and will get back to you soon.
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Label className="fw-semibold">Your Name</Form.Label>
                      <Form.Control 
                        type="text" 
                        name="name" 
                        value={formData.name} 
                        onChange={handleChange} 
                        required
                        placeholder="Enter your full name"
                        style={{ borderRadius: "8px", border: "2px solid #e0e0e0" }}
                      />
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Label className="fw-semibold">Email Address</Form.Label>
                      <Form.Control 
                        type="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleChange} 
                        required
                        placeholder="your.email@example.com"
                        style={{ borderRadius: "8px", border: "2px solid #e0e0e0" }}
                      />
                    </Col>
                  </Row>
                  
                  <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold">Your Message</Form.Label>
                    <Form.Control 
                      as="textarea" 
                      name="message" 
                      rows={6} 
                      value={formData.message} 
                      onChange={handleChange} 
                      required
                      placeholder="Tell us how we can help you..."
                      style={{ borderRadius: "8px", border: "2px solid #e0e0e0" }}
                    />
                  </Form.Group>
                  
                  <Button 
                    variant="secondary" 
                    type="submit" 
                    className="w-100 py-2 fw-bold"
                    disabled={isSubmitting}
                    style={{ 
                      borderRadius: "8px",
                      fontSize: "16px",
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      border: "none"
                    }}
                  >
                    {isSubmitting ? "Sending..." : <><FaPaperPlane className="me-2" />Send Message</>}
                  </Button>
                </Form>
              </Card.Body>
            </Card>

            {/* Additional Info */}
            <Card className="mt-4 shadow-sm border-0" style={{ borderRadius: "12px", backgroundColor: "#f0f0f0" }}>
              <Card.Body className="p-4">
                <h6 className="fw-bold mb-3 d-flex align-items-center"><FaLightbulb className="me-2" />Quick Tips</h6>
                <ul className="mb-0" style={{ fontSize: "14px", lineHeight: "2" }}>
                  <li>For urgent medical queries, please call our helpline</li>
                  <li>Response time: We typically respond within 24 hours</li>
                  <li>For order-related issues, include your order ID in the message</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
