const API_BASE_URL = "http://localhost:8080/api";

// Create Razorpay order
export async function createRazorpayOrder(amount) {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_BASE_URL}/payment/create-order`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ amount: amount * 100 }), // Convert to paise
  });

  if (!response.ok) {
    throw new Error("Failed to create payment order");
  }

  return response.json();
}

// Verify payment
export async function verifyPayment(paymentData) {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_BASE_URL}/payment/verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(paymentData),
  });

  if (!response.ok) {
    throw new Error("Payment verification failed");
  }

  return response.json();
}

// Initialize Razorpay payment
export function initializeRazorpay(options) {
  return new Promise((resolve, reject) => {
    // Wait for Razorpay to load
    const checkRazorpay = () => {
      if (window.Razorpay) {
        const rzp = new window.Razorpay({
          ...options,
          handler: function (response) {
            resolve(response);
          },
          modal: {
            ondismiss: function () {
              reject(new Error("Payment cancelled"));
            },
          },
        });
        rzp.open();
      } else {
        // Retry after 100ms
        setTimeout(checkRazorpay, 100);
      }
    };
    
    // Start checking
    checkRazorpay();
    
    // Timeout after 5 seconds
    setTimeout(() => {
      if (!window.Razorpay) {
        reject(new Error("Razorpay SDK failed to load. Please check your internet connection."));
      }
    }, 5000);
  });
}