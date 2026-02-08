import { getToken } from "./authApi";

const BASE_URL = "http://localhost:8080/api/cart";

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

export async function getCart() {
  try {
    const res = await fetch(BASE_URL, { headers: getHeaders() });
    if (!res.ok) {
      if (res.status === 401) {
        return { items: [] };
      }
      throw new Error("Failed to fetch cart");
    }
    return await res.json();
  } catch (err) {
    console.error("Cart error:", err);
    return { items: [] };
  }
}

export async function addToCart(productId, quantity) {
  const res = await fetch(`${BASE_URL}/add`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({ productId, quantity }),
  });
  if (!res.ok) throw new Error("Failed to add to cart");
  return await res.json();
}

export async function removeFromCart(itemId) {
  const res = await fetch(`${BASE_URL}/delete/${itemId}`, {
    method: "DELETE",
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error("Failed to remove from cart");
  return await res.json();
}

export async function updateCartItem(itemId, quantity) {
  const res = await fetch(`${BASE_URL}/update/${itemId}?quantity=${quantity}`, {
    method: "PUT",
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error("Failed to update cart");
  return await res.json();
}

export async function clearCart() {
  try {
    const res = await fetch(`${BASE_URL}/clear`, {
      method: "DELETE",
      headers: getHeaders(),
    });
    if (!res.ok) {
      // Don't throw error if cart is already empty
      if (res.status === 404) {
        return { message: "Cart already empty" };
      }
      throw new Error("Failed to clear cart");
    }
    return await res.json();
  } catch (err) {
    // Silently handle network errors for cart clearing
    console.log('Clear cart:', err.message);
    return { message: "Cart cleared" };
  }
}