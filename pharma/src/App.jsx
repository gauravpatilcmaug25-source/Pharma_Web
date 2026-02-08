import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './styles/global.css';
import ErrorBoundary from "./Pages/ErrorBoundary";
import { NavbarHeader } from "./Components/NavbarHeader";
import { Footer } from "./Components/Footer";
import { HomePage } from "./Pages/HomePage";
import { ProductDetailsPage } from "./Pages/ProductDetailsPage";
import { SearchResultsPage } from "./Pages/SearchResultsPage";
import { AdminPanel } from "./Pages/AdminPanel";
import { AboutUsPage } from "./Pages/AboutUsPage";
import { ContactUsPage } from "./Pages/ContactUsPage";
import { LoginPage } from "./Pages/LoginPage";
import { SignupPage } from "./Pages/SignupPage";174
import { CartPage } from "./Pages/CartPage";
import { CheckoutPage } from "./Pages/CheckoutPage";
import { OrderSummaryPage } from "./Pages/OrderSummaryPage";
import { OrderSuccessPage } from "./Pages/OrderSuccessPage";
import { OrderHistoryPage } from "./Pages/OrderHistoryPage";
import { CustomerDashboard } from "./Pages/CustomerDashboard";

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="d-flex flex-column min-vh-100" style={{fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif'}}>
          <NavbarHeader />

          <main className="flex-grow-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/product/:productId" element={<ProductDetailsPage />} />
              <Route path="/search" element={<SearchResultsPage />} />
              <Route path="/admin" element={<AdminPanel />} />
              <Route path="/about" element={<AboutUsPage />} />
              <Route path="/contact" element={<ContactUsPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/dashboard" element={<CustomerDashboard />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/order-summary/:orderId" element={<OrderSummaryPage />} />
              <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />
              <Route path="/orders" element={<OrderHistoryPage />} />
              <Route path="/order-history" element={<OrderHistoryPage />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
