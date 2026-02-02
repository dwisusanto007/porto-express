import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export interface Product {
  _id?: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  category?: string;
  imageUrl?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
}

export const productAPI = {
  getAll: async () => {
    const response = await axios.get(`${API_URL}/products`);
    return response.data.data;
  },

  getById: async (id: string) => {
    const response = await axios.get(`${API_URL}/products/${id}`);
    return response.data.data;
  },

  create: async (product: Product) => {
    const response = await axios.post(`${API_URL}/products`, product);
    return response.data.data;
  },

  update: async (id: string, product: Partial<Product>) => {
    const response = await axios.put(`${API_URL}/products/${id}`, product);
    return response.data.data;
  },

  delete: async (id: string) => {
    const response = await axios.delete(`${API_URL}/products/${id}`);
    return response.data;
  }
};
