import React, { useState, useEffect } from "react";
import { Navbar, Container, Form, FormControl, Button, Nav, Badge } from "react-bootstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { getUser, logout, isLoggedIn } from "../Api/authApi";
import { getCart } from "../Api/cartApi";
import { FaPills, FaShoppingCart, FaUser, FaCog, FaLock, FaHistory } from "react-icons/fa";


export function NavbarHeader() {
  const [query, setQuery] = useState("");
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [isLogged, setIsLogged] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    checkLoginStatus();
    const interval = setInterval(checkLoginStatus, 5000); // Reduced frequency

    const handleCartUpdate = () => {
      if (isLogged && user?.role === "CUSTOMER") {
        loadCartCount();
      }
    };
    window.addEventListener('cartUpdated', handleCartUpdate);
    return () => {
      clearInterval(interval);
      window.removeEventListener('cartUpdated', handleCartUpdate);
    };
  }, [location]);

  function checkLoginStatus() {
    const currentUser = getUser();
    const logged = isLoggedIn();
    setUser(currentUser);
    setIsLogged(logged);

    if (logged && currentUser?.role === "CUSTOMER") {
      loadCartCount();
    }
  }

  async function loadCartCount() {
    try {
      const cart = await getCart();
      const count = cart.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
      setCartCount(count);
    } catch (err) {
      setCartCount(0);
    }
  }

  function handleSearch(e) {
    const value = e.target.value;
    setQuery(value);
    if (value.trim()) {
      navigate(`/search?q=${value}`);
    }
  }

  function handleLogout() {
    logout();
    setUser(null);
    setIsLogged(false);
    setCartCount(0);
    navigate("/");
  }

  return (
    <Navbar bg="light" className="shadow-sm sticky-top">
      <Container fluid>
        <Link to="/" className="navbar-brand text-decoration-none fw-bold fs-5 d-flex align-items-center">
          <FaPills className="me-2" style={{color: '#667eea'}} /> Pharma Store
        </Link>

        <Form className="d-flex flex-grow-1 mx-3">
          <FormControl
            type="search"
            placeholder="Search medicines..."
            value={query}
            onChange={handleSearch}
            className="me-2"
          />
        </Form>

        <Nav className="ms-auto gap-2">
          <Link 
            to="/about" 
            className="btn btn-sm" 
            style={{
              border: '1px solid #667eea', 
              color: '#667eea',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#667eea';
              e.target.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#667eea';
            }}
          >
            About
          </Link>
          <Link 
            to="/contact" 
            className="btn btn-sm" 
            style={{
              border: '1px solid #667eea', 
              color: '#667eea',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#667eea';
              e.target.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#667eea';
            }}
          >
            Contact
          </Link>

          {isLogged && user ? (
            <>
              {user.role === "ADMIN" ? (
                <>
                  <Link 
                    to="/admin" 
                    className="btn btn-sm d-flex align-items-center" 
                    style={{
                      border: '1px solid #667eea', 
                      color: '#667eea',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#667eea';
                      e.target.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                      e.target.style.color = '#667eea';
                    }}
                  >
                    <FaCog className="me-1" /> Admin
                  </Link>
                  <span className="btn btn-sm d-flex align-items-center">
                    <FaUser className="me-1" /> {user.email}
                  </span>
                  <Button variant="danger" size="sm" onClick={handleLogout}>Logout</Button>
                </>
              ) : (
                <>
                  <Link 
                    to="/cart" 
                    className="btn btn-sm position-relative d-flex align-items-center" 
                    style={{
                      border: '1px solid #667eea', 
                      color: '#667eea',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#667eea';
                      e.target.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                      e.target.style.color = '#667eea';
                    }}
                  >
                    Cart
                    {cartCount > 0 && <Badge bg="danger" className="position-absolute top-0 start-100 translate-middle">{cartCount}</Badge>}
                  </Link>
                  <Link 
                    to="/order-history" 
                    className="btn btn-sm d-flex align-items-center" 
                    style={{
                      border: '1px solid #667eea', 
                      color: '#667eea',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#667eea';
                      e.target.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                      e.target.style.color = '#667eea';
                    }}
                  >
                    Orders
                  </Link>
                  <span className="btn btn-sm d-flex align-items-center">
                    <FaUser className="me-1" /> {user.email}
                  </span>
                  <Button variant="danger" size="sm" onClick={handleLogout}>Logout</Button>
                </>
              )}
            </>
          ) : (
            <>
              <Link 
                to="/login" 
                className="btn btn-sm d-flex align-items-center" 
                style={{
                  backgroundColor: '#667eea', 
                  color: 'white', 
                  border: 'none',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#5a67d8';
                  e.target.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#667eea';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <FaLock className="me-1" /> Login
              </Link>
              <Link 
                to="/signup" 
                className="btn btn-sm" 
                style={{
                  border: '1px solid #667eea', 
                  color: '#667eea',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#667eea';
                  e.target.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = '#667eea';
                }}
              >
                Sign Up
              </Link>
            </>
          )}
        </Nav>
      </Container>
    </Navbar>
  );
}
