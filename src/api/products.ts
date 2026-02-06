import { apiClient } from './client';
import type { Product, ProductsResponse } from '../types';

export const productsAPI = {
  getAll: async (limit: number = 100, skip: number = 0): Promise<ProductsResponse> => {
    const response = await apiClient.get<ProductsResponse>(`/products?limit=${limit}&skip=${skip}`);
    return response.data;
  },

  search: async (query: string): Promise<ProductsResponse> => {
    const response = await apiClient.get<ProductsResponse>(`/products/search?q=${query}`);
    return response.data;
  },

  add: async (product: Partial<Product>): Promise<Product> => {
    const response = await apiClient.post<Product>('/products/add', product);
    return response.data;
  },

  update: async (id: number, product: Partial<Product>): Promise<Product> => {
    const response = await apiClient.put<Product>(`/products/${id}`, product);
    return response.data;
  },

  delete: async (id: number): Promise<Product> => {
    const response = await apiClient.delete<Product>(`/products/${id}`);
    return response.data;
  },
};
