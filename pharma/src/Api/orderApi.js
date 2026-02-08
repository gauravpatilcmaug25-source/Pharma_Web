import { getToken } from "./authApi";

const BASE_URL = "http://localhost:8080/api/orders";

function getHeaders() {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
}

export async function getAllOrders() {
  const res = await fetch(`${BASE_URL}/all`, { headers: getHeaders() });
  if (!res.ok) throw new Error("Failed to fetch orders");
  return await res.json();
}

export const getOrderHistory = getAllOrders;
export const getOrderById = async (id) => {
  const orders = await getAllOrders();
  return orders.find(o => o.id === parseInt(id));
};

export const placeOrder = async (data) => {
  const token = getToken();
  if (!token) {
    throw new Error("Please login first");
  }

  const res = await fetch(`${BASE_URL}/place`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(data || {}),
  });

  if (res.status === 403) {
    throw new Error("Authentication failed. Please login again.");
  }

  const text = await res.text();
  console.log("Response Content-Type:", res.headers.get("content-type"));

  if (!res.ok) {
    throw new Error(`Failed to place order: ${text}`);
  }

  let orderId = null;
  try {
    const json = JSON.parse(text);
    orderId = json.id;
  } catch (e) {
    console.warn("Failed to parse response as JSON. Attempting to recover Order ID...");
    const idMatch = text.match(/"id":(\d+)/);
    if (idMatch && idMatch[1]) {
      orderId = parseInt(idMatch[1], 10);
    }
  }

  if (orderId) {
    // Frontend Workaround: Save order ID to localStorage to track user history
    // because backend does not return user info in getAllOrders
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.email) {
      const storageKey = `orders_${user.email}`;
      const existingOrders = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (!existingOrders.includes(orderId)) {
        existingOrders.push(orderId);
        localStorage.setItem(storageKey, JSON.stringify(existingOrders));
      }
    }
    return { id: orderId };
  }

  throw new Error(`Server returned invalid response. Could not recover Order ID.`);
};

export async function downloadInvoice(orderId) {
  const res = await fetch(`${BASE_URL}/${orderId}/invoice`, { headers: getHeaders() });
  if (!res.ok) throw new Error("Failed to download invoice");
  return await res.blob();
}
