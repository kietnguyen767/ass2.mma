import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

// Types
export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: Rating;
}

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API Methods
export const productAPI = {
  /**
   * Get all products
   */
  getAllProducts: async (): Promise<Product[]> => {
    const response = await api.get<Product[]>('/products');
    return response.data;
  },

  /**
   * Get single product by ID
   */
  getProductById: async (id: number): Promise<Product> => {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
  },

  /**
   * Get products with limit (for pagination)
   */
  getProductsWithLimit: async (limit: number): Promise<Product[]> => {
    const response = await api.get<Product[]>(`/products?limit=${limit}`);
    return response.data;
  },

  /**
   * Get products by category
   */
  getProductsByCategory: async (category: string): Promise<Product[]> => {
    const response = await api.get<Product[]>(`/products/category/${category}`);
    return response.data;
  },

  /**
   * Get all categories
   */
  getCategories: async (): Promise<string[]> => {
    const response = await api.get<string[]>('/products/categories');
    return response.data;
  },
};

export default api;