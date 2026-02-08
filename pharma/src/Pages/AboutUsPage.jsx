import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaCheckCircle, FaTruck, FaDollarSign, FaUserMd, FaBox, FaLock, FaBullseye, FaEye, FaPills, FaHandshake, FaBolt } from "react-icons/fa";

export function AboutUsPage() {
  const features = [
    {
      icon: <FaCheckCircle />,
      title: "Authentic Medicines",
      description: "All products sourced from certified suppliers with verified authenticity"
    },
    {
      icon: <FaTruck />,
      title: "Fast Delivery",
      description: "Quick and reliable doorstep delivery across the country"
    },
    {
      icon: <FaDollarSign />,
      title: "Best Prices",
      description: "Competitive pricing with regular discounts and offers"
    },
    {
      icon: <FaUserMd />,
      title: "Expert Support",
      description: "24/7 customer care with healthcare professionals"
    },
    {
      icon: <FaBox />,
      title: "Wide Range",
      description: "Extensive collection of healthcare and wellness products"
    },
    {
      icon: <FaLock />,
      title: "Secure Shopping",
      description: "Safe and encrypted transactions for your peace of mind"
    }
  ];

  const stats = [
    { number: "1M+", label: "Happy Customers" },
    { number: "50K+", label: "Products" },
    { number: "100+", label: "Cities Served" },
    { number: "24/7", label: "Support" }
  ];

  return (
    <div style={{ backgroundColor: "#f8f9fa" }}>
      {/* Hero Section */}
      <div style={{ 
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
        padding: "80px 0",
        textAlign: "center"
      }}>
        <Container>
          <h1 className="display-4 fw-bold mb-3">About Pharma Store</h1>
          <p className="fs-5" style={{ opacity: 0.9 }}>
            Your trusted online pharmacy dedicated to providing quality medicines and healthcare products at affordable prices.
          </p>
        </Container>
      </div>

      <Container className="py-5">
        {/* Mission & Vision */}
        <Row className="mb-5">
          <Col md={6} className="mb-4">
            <Card className="h-100 shadow-sm border-0" style={{ borderRadius: "15px", overflow: "hidden" }}>
              <Card.Body className="p-4" style={{ backgroundColor: "#e3f2fd" }}>
                <div className="text-center mb-3">
                  <FaBullseye style={{ fontSize: "48px", color: "#667eea" }} />
                </div>
                <h3 className="text-center mb-3 fw-bold">Our Mission</h3>
                <p className="text-center text-muted" style={{ lineHeight: "1.8" }}>
                  To make quality healthcare accessible to everyone by providing authentic medicines, 
                  health products, and expert guidance at competitive prices.
                </p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} className="mb-4">
            <Card className="h-100 shadow-sm border-0" style={{ borderRadius: "15px", overflow: "hidden" }}>
              <Card.Body className="p-4" style={{ backgroundColor: "#f3e5f5" }}>
                <div className="text-center mb-3">
                  <FaEye style={{ fontSize: "48px", color: "#764ba2" }} />
                </div>
                <h3 className="text-center mb-3 fw-bold">Our Vision</h3>
                <p className="text-center text-muted" style={{ lineHeight: "1.8" }}>
                  To be the most trusted online pharmacy platform, delivering excellence in 
                  healthcare services and customer satisfaction across India.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Stats Section */}
        <Row className="mb-5">
          {stats.map((stat, index) => (
            <Col md={3} sm={6} key={index} className="mb-4">
              <Card className="text-center shadow-sm border-0 h-100" style={{ borderRadius: "15px" }}>
                <Card.Body className="p-4">
                  <div className="display-4 fw-bold text-secondary mb-2">{stat.number}</div>
                  <div className="text-muted fw-semibold">{stat.label}</div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Why Choose Us */}
        <div className="mb-5">
          <h2 className="text-center mb-5 fw-bold">Why Choose Us?</h2>
          <Row className="g-4">
            {features.map((feature, index) => (
              <Col md={4} sm={6} key={index}>
                <Card className="h-100 shadow-sm border-0" style={{ 
                  borderRadius: "15px",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  cursor: "pointer"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
                }}>
                  <Card.Body className="p-4 text-center">
                    <div style={{ fontSize: "48px", marginBottom: "15px", color: "#667eea" }}>{feature.icon}</div>
                    <h5 className="fw-bold mb-3">{feature.title}</h5>
                    <p className="text-muted" style={{ lineHeight: "1.6" }}>{feature.description}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>

        {/* Values Section */}
        <Row className="mb-5">
          <Col md={12}>
            <Card className="shadow-sm border-0" style={{ borderRadius: "15px", backgroundColor: "#fff3cd" }}>
              <Card.Body className="p-5">
                <h3 className="text-center mb-4 fw-bold">Our Core Values</h3>
                <Row>
                  <Col md={4} className="mb-3">
                    <div className="d-flex align-items-start">
                      <div style={{ fontSize: "32px", marginRight: "15px", color: "#667eea" }}><FaPills /></div>
                      <div>
                        <h6 className="fw-bold">Quality First</h6>
                        <p className="text-muted small mb-0">We ensure every product meets the highest quality standards</p>
                      </div>
                    </div>
                  </Col>
                  <Col md={4} className="mb-3">
                    <div className="d-flex align-items-start">
                      <div style={{ fontSize: "32px", marginRight: "15px", color: "#667eea" }}><FaHandshake /></div>
                      <div>
                        <h6 className="fw-bold">Customer Care</h6>
                        <p className="text-muted small mb-0">Your health and satisfaction are our top priorities</p>
                      </div>
                    </div>
                  </Col>
                  <Col md={4} className="mb-3">
                    <div className="d-flex align-items-start">
                      <div style={{ fontSize: "32px", marginRight: "15px", color: "#667eea" }}><FaBolt /></div>
                      <div>
                        <h6 className="fw-bold">Innovation</h6>
                        <p className="text-muted small mb-0">Constantly improving our services and technology</p>
                      </div>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
