import React, { useState, useEffect } from "react";
import { Container, Row, Col, Carousel } from "react-bootstrap";
import { ProductCard } from "../Components/ProductCard";
import { categories } from "../data/mockData";
import { fetchProducts } from "../Api/productApi";
import { 
  FaBoxOpen, 
  FaThermometerHalf, 
  FaSyringe, 
  FaPills, 
  FaTint, 
  FaAppleAlt, 
  FaFemale, 
  FaMale, 
  FaBaby, 
  FaLeaf, 
  FaSeedling, 
  FaHandHoldingHeart, 
  FaStethoscope 
} from "react-icons/fa";

const categoryMap = {
  "cold-cough": "COLD_AND_COUGH",
  "diabetes-care": "DIABETES_CARE",
  "pain-relief": "PAIN_RELIEF",
  "skin-care": "SKIN_CARE",
  "digestive-health": "DIGESTIVE_HEALTH",
  "womens-health": "WOMENS_HEALTH",
  "mens-health": "MENS_HEALTH",
  "baby-care": "BABY_CARE",
  "ayurvedic": "AYURVEDIC",
  "homeopathic": "HOMEOPATHIC",
  "personal-care": "PERSONAL_CARE",
  "health-conditions": "HEALTH_CONDITIONS",
};

const banners = [
  { 
    id: 1, 
    title: "Quality Medicines", 
    subtitle: "Trusted by millions worldwide", 
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=1200&h=400&fit=crop&crop=center",
    overlay: "rgba(102, 126, 234, 0.1)"
  },
  { 
    id: 2, 
    title: "Fast Delivery", 
    subtitle: "Get medicines at your doorstep", 
    image: "https://plus.unsplash.com/premium_photo-1681487829842-2aeff98f8b63?w=1200&h=400&fit=crop&crop=center",
    overlay: "rgba(102, 126, 234, 0.1)"
  },
  { 
    id: 3, 
    title: "Best Prices", 
    subtitle: "Affordable healthcare for all", 
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=1200&h=400&fit=crop&crop=center",
    overlay: "rgba(102, 126, 234, 0.1)"
  },
  { 
    id: 4, 
    title: "Expert Support", 
    subtitle: "24/7 professional care", 
    image: "https://images.unsplash.com/photo-1758691463110-697a814b2033?w=1200&h=400&fit=crop&crop=center",
    overlay: "rgba(102, 126, 234, 0.1)"
  },
];

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
    const interval = setInterval(loadProducts, 5000);
    return () => clearInterval(interval);
  }, []);

  async function loadProducts() {
    try {
      const data = await fetchProducts();
      setProducts(data || []);
    } catch (err) {
      console.error("Error loading products:", err);
      setProducts([]);
    }
  }

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products.slice(0, 12);

  return (
    <>
      {/* Carousel Banner */}
      <Carousel className="mb-5" interval={4000}>
        {banners.map((banner) => (
          <Carousel.Item key={banner.id}>
            <div 
              style={{ 
                backgroundImage: `linear-gradient(${banner.overlay}, ${banner.overlay}), url(${banner.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "400px", 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center", 
                color: "white"
              }}
            >
              <div className="text-center">
                <h1 className="display-4 fw-bold mb-3" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.5)'}}>{banner.title}</h1>
                <p className="fs-4 mb-4" style={{textShadow: '1px 1px 2px rgba(0,0,0,0.5)'}}>{banner.subtitle}</p>
                <button className="btn btn-lg px-4 py-2" style={{backgroundColor: '#87CEEB', border: 'none', color: 'white'}}>Shop Now</button>
              </div>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>

      <Container fluid className="px-4 pb-5" style={{fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif'}}>
        {/* Categories Section */}
        <div className="mb-5">
          <h2 className="mb-4 fw-bold">Shop by Category</h2>
          <div style={{ overflowX: "auto", paddingBottom: "10px" }}>
            <div style={{ display: "flex", gap: "8px", minWidth: "min-content" }}>
              <div
                onClick={() => setSelectedCategory(null)}
                className={`p-3 rounded text-center flex-shrink-0 ${selectedCategory === null ? "text-white" : "bg-light border"}`}
                style={selectedCategory === null ? {backgroundColor: '#667eea'} : {}}
                style={{ minWidth: "110px", cursor: "pointer", transition: "all 0.3s" }}
              >
                <div className="fs-5 mb-2"><FaBoxOpen style={{color: '#667eea'}} /></div>
                <div className="small fw-bold">All</div>
              </div>

              {categories.map((category) => (
                <div
                  key={category.id}
                  onClick={() => setSelectedCategory(categoryMap[category.slug])}
                  className={`p-3 rounded text-center flex-shrink-0 ${selectedCategory === categoryMap[category.slug] ? "text-white" : "bg-light border"}`}
                  style={selectedCategory === categoryMap[category.slug] ? {backgroundColor: '#667eea'} : {}}
                  style={{ minWidth: "110px", cursor: "pointer", transition: "all 0.3s" }}
                >
                  <div className="fs-5 mb-2">
                    {(() => {
                      const iconMap = {
                        FaThermometerHalf: <FaThermometerHalf style={{color: '#667eea'}} />,
                        FaSyringe: <FaSyringe style={{color: '#667eea'}} />,
                        FaPills: <FaPills style={{color: '#667eea'}} />,
                        FaTint: <FaTint style={{color: '#667eea'}} />,
                        FaAppleAlt: <FaAppleAlt style={{color: '#667eea'}} />,
                        FaFemale: <FaFemale style={{color: '#667eea'}} />,
                        FaMale: <FaMale style={{color: '#667eea'}} />,
                        FaBaby: <FaBaby style={{color: '#667eea'}} />,
                        FaLeaf: <FaLeaf style={{color: '#667eea'}} />,
                        FaSeedling: <FaSeedling style={{color: '#667eea'}} />,
                        FaHandHoldingHeart: <FaHandHoldingHeart style={{color: '#667eea'}} />,
                        FaStethoscope: <FaStethoscope style={{color: '#667eea'}} />
                      };
                      return iconMap[category.iconName] || <FaPills style={{color: '#667eea'}} />;
                    })()} 
                  </div>
                  <div className="small fw-bold">{category.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div>
          <div className="mb-4">
            <h2 className="fw-bold">{selectedCategory ? `${categories.find((c) => categoryMap[c.slug] === selectedCategory)?.name}` : "All Products"}</h2>
            <p className="text-muted">Showing {filteredProducts.length} product(s)</p>
          </div>

          <Row className="g-3">
            {filteredProducts.map((product) => (
              <Col key={product.id} lg={2} md={3} sm={4} xs={6}>
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
        </div>
      </Container>
    </>
  );
}
