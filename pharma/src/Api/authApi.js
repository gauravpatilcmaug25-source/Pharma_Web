const BASE_URL = "http://localhost:8080/api/auth";

export async function signup(userData) {
  const res = await fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  if (!res.ok) {
    const error = await res.text();
    throw new Error(error || "Signup failed");
  }
  return await res.text();
}

export async function login(credentials) {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  if (!res.ok) {
    const error = await res.text();
    throw new Error(error || "Login failed");
  }
  const response = await res.json();
  const token = response.token;
  const role = credentials.email.toLowerCase().endsWith("@admin.com") ? "ADMIN" : "CUSTOMER";
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify({ email: credentials.email, role }));
  localStorage.setItem("isLoggedIn", "true");
  return { token, role, email: credentials.email };
}

export async function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("isLoggedIn");
}

export function getToken() {
  return localStorage.getItem("token");
}

export function getUser() {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}

export function isLoggedIn() {
  return localStorage.getItem("isLoggedIn") === "true";
}

export function isAdmin() {
  const user = getUser();
  return user?.role === "ADMIN";
}

export function isCustomer() {
  const user = getUser();
  return user?.role === "CUSTOMER";
}
