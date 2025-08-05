import axios from "axios";

const API_BASE = "https://localhost:7084/api"; // Update if needed

export const getAllProducts = async () => {
  const response = await axios.get(`${API_BASE}/Products`);
  return response.data;
};
export const getProductById = async (id) => {
  const response = await axios.get(`${API_BASE}/Products/${id}`);
  return response.data;
};

export const createProduct = async (productData) => {
  const response = await axios.post(`${API_BASE}/Products`, productData);
  return response.data;
};

export const updateProduct = async (id, productData) => {
  const response = await axios.put(`${API_BASE}/Products/${id}`, productData);
  return response.data;
};
