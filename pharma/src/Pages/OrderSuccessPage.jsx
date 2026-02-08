import React from 'react';
import { Container, Card, Button, Alert } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { downloadInvoice } from '../Api/orderApi';

export function OrderSuccessPage() {
  const { orderId } = useParams();

  const handleDownloadInvoice = async () => {
    try {
      // Since backend returns mock orders, show a message instead
      alert(`Invoice for Order #${orderId} will be available once the order is processed.`);
    } catch (error) {
      alert('Invoice not available yet');
    }
  };

  return (
    <Container className="py-5">
      <div className="text-center">
        <Card className="mx-auto" style={{ maxWidth: '500px' }}>
          <Card.Body className="p-5">
            <div className="text-success mb-4" style={{ fontSize: '4rem' }}>
              ✅
            </div>
            <h2 className="text-success mb-3">Order Placed Successfully!</h2>
            <p className="text-muted mb-4">
              Your order #{orderId} has been placed successfully.
            </p>
            
            <div className="d-grid gap-2">
              <Button 
                variant="outline-secondary" 
                size="lg"
                onClick={handleDownloadInvoice}
              >
                📄 Invoice (Coming Soon)
              </Button>
              
              <Link to="/orders" className="btn btn-outline-secondary">
                View All Orders
              </Link>
              
              <Link to="/" className="btn btn-outline-secondary">
                Continue Shopping
              </Link>
            </div>
          </Card.Body>
        </Card>
      </div>
    </Container>
  );
}