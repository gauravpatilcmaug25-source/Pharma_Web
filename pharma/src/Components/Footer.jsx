import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaPills, FaPhone, FaEnvelope, FaClock } from "react-icons/fa";

// Footer component displays company information and links
export function Footer() {
  return (
    <footer className="bg-dark text-white mt-5" style={{fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif'}}>
      {/* Main Footer Content */}
      <div className="py-3">
        <Container>
          <Row>
            {/* Company info */}
            <Col md={4} className="mb-3">
              <h5 className="fw-bold mb-2 d-flex align-items-center">
                <FaPills className="me-2" style={{color: '#667eea'}} /> 
                Pharma Store
              </h5>
              <p className="text-light mb-2" style={{fontSize: '14px'}}>
                Your trusted online pharmacy for quality medicines.
              </p>
              <div className="d-flex gap-3">
                <a href="#" className="text-light" style={{fontSize: '1.2rem', transition: 'color 0.3s'}} onMouseEnter={(e) => e.target.style.color = '#0d6efd'} onMouseLeave={(e) => e.target.style.color = '#f8f9fa'}>
                  <FaFacebookF />
                </a>
                <a href="#" className="text-light" style={{fontSize: '1.2rem', transition: 'color 0.3s'}} onMouseEnter={(e) => e.target.style.color = '#0d6efd'} onMouseLeave={(e) => e.target.style.color = '#f8f9fa'}>
                  <FaTwitter />
                </a>
                <a href="#" className="text-light" style={{fontSize: '1.2rem', transition: 'color 0.3s'}} onMouseEnter={(e) => e.target.style.color = '#0d6efd'} onMouseLeave={(e) => e.target.style.color = '#f8f9fa'}>
                  <FaInstagram />
                </a>
                <a href="#" className="text-light" style={{fontSize: '1.2rem', transition: 'color 0.3s'}} onMouseEnter={(e) => e.target.style.color = '#0d6efd'} onMouseLeave={(e) => e.target.style.color = '#f8f9fa'}>
                  <FaLinkedinIn />
                </a>
              </div>
            </Col>

            {/* Quick links */}
            <Col md={3} className="mb-3">
              <h6 className="fw-bold mb-2">Links</h6>
              <ul className="list-unstyled" style={{fontSize: '14px'}}>
                <li className="mb-1"><a href="/about" className="text-light text-decoration-none">About</a></li>
                <li className="mb-1"><a href="/contact" className="text-light text-decoration-none">Contact</a></li>
                <li className="mb-1"><a href="#" className="text-light text-decoration-none">FAQs</a></li>
              </ul>
            </Col>

            <Col md={5} className="mb-3">
              <h6 className="fw-bold mb-2">Contact</h6>
              <div className="text-light" style={{fontSize: '13px'}}>
                <p className="mb-1 d-flex align-items-center">
                  <FaPhone className="me-2" style={{color: '#667eea'}} />
                  +91 5467899341
                </p>
                <p className="mb-1 d-flex align-items-center">
                  <FaEnvelope className="me-2" style={{color: '#667eea'}} />
                  pharmastore@support.com
                </p>
                <Form className="d-flex mt-2" style={{maxWidth: '250px'}}>
                  <Form.Control 
                    type="email" 
                    placeholder="Subscribe" 
                    className="me-2"
                    size="sm"
                  />
                  <Button size="sm" style={{backgroundColor: '#667eea', border: 'none'}}>Go</Button>
                </Form>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Bottom Footer */}
      <div className="bg-black py-2">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <p className="mb-0 text-light" style={{fontSize: '13px'}}>&copy; 2024 Pharma Store. All rights reserved.</p>
            </Col>
            <Col md={6} className="text-md-end">
              <a href="#" className="text-light text-decoration-none me-2" style={{fontSize: '13px'}}>Privacy</a>
              <a href="#" className="text-light text-decoration-none me-2" style={{fontSize: '13px'}}>Terms</a>
              <a href="#" className="text-light text-decoration-none" style={{fontSize: '13px'}}>Returns</a>
            </Col>
          </Row>
        </Container>
      </div>
    </footer>
  );
}
