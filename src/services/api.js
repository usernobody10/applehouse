import axios from "axios";

export async function getProducts(query = "") {
    const response = await axios.get(`/api/products?${query}`);
    return response.data;
}

export async function getProductById(id) {
    const response = await axios.get(`/api/products/${id}`);
    return response.data;
}

export async function createProduct(product) {
    const response = await axios.post("/api/products", product);
    return response.data;
}

export async function updateProduct(id, product) {
    const response = await axios.put(`/api/products/${id}`, product);
    return response.data;
}

export async function deleteProduct(id) {
    await axios.delete(`/api/products/${id}`);
}

// user

export async function registerUser(user) {
    const response = await axios.post("/api/users", user);
    return response.data;
}

export async function getUserFavorites(userId, onlyIds = false, query = "") {
    const response = await axios.get(`/api/users/${userId}/favorites?onlyids=${onlyIds}&${query}`);
    return response.data;
}

export async function addToFavorites(userId, productId) {
    const response = await axios.post(`/api/users/${userId}/favorites`, { productId });
    return response.data;
}

export async function removeFromFavorites(userId, productId) {
    const response = await axios.delete(`/api/users/${userId}/favorites?productId=${productId}`);
    return response.data;
}

// support

export async function sendSupportEmail(data) {
    const response = await axios.post("/api/support", data);
    return response.data;
}

// emails

export async function suscribeEmail(email) {
    const response = await axios.post("/api/emails/subscribe", { email });
    return response.data;
}