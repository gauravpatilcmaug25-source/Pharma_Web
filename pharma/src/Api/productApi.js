import { getToken } from "./authApi";

const BASE_URL = "http://localhost:8080/api/products";

function getHeaders() {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    "Authorization": token ? `Bearer ${token}` : "",
  };
}

export async function fetchProducts() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch");
  const data = await res.json();
  if (data && data.length > 0) {
    console.log("Debug - First Product:", data[0]);
    console.log("Debug - Image Field Check:", {
      imageUrl: data[0].imageUrl,
      image: data[0].image,
      img: data[0].img,
      picture: data[0].picture,
      base64: data[0].base64
    });
  }
  return data;
}

export async function getProduct(id) {
  const res = await fetch(`${BASE_URL}/${id}`);
  if (!res.ok) throw new Error("Failed to fetch product");
  return await res.json();
}

export async function createProduct(data) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create");
  return await res.json();
}

export async function updateProduct(id, data) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update");
  return await res.json();
}

export async function deleteProduct(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error("Failed to delete");
  return true;
}

export async function getProductsByCategory(category) {
  const res = await fetch(`${BASE_URL}/category/${category}`);
  if (!res.ok) throw new Error("Failed to fetch products by category");
  return await res.json();
}

export async function searchProducts(keyword) {
  const res = await fetch(`${BASE_URL}/search/${keyword}`);
  if (!res.ok) throw new Error("Failed to search products");
  return await res.json();
}

export async function uploadImage(file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("http://localhost:8080/api/upload", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${getToken()}`,
    },
    body: formData,
  });

  if (!res.ok) throw new Error("Failed to upload image");
  const data = await res.json();
  return data.imageUrl;
}
