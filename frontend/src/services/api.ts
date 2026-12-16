import axios from 'axios';
import type { AdminProduct, BrandContentState } from '../utils/adminStorage';
import type { CategoryInfo } from '../data/mockProducts';
import type { GalleryItem } from '../data/mockGallery';
import type { Testimonial } from '../components/home/TestimonialsSection';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productsApi = {
  getAll: () => api.get<{ success: boolean; data: AdminProduct[] }>('/products'),
  create: (payload: Omit<AdminProduct, 'id'>) =>
    api.post<{ success: boolean; data: AdminProduct }>('/products', payload),
  update: (id: string, payload: Partial<AdminProduct>) =>
    api.put<{ success: boolean; data: AdminProduct }>(`/products/${id}`, payload),
  remove: (id: string) => api.delete(`/products/${id}`),
};

export const categoriesApi = {
  getAll: () => api.get<{ success: boolean; data: CategoryInfo[] }>('/categories'),
  updateAll: (payload: CategoryInfo[]) =>
    api.put<{ success: boolean; data: CategoryInfo[] }>('/categories', payload),
};

export const galleryApi = {
  getAll: () => api.get<{ success: boolean; data: GalleryItem[] }>('/gallery'),
  create: (payload: Omit<GalleryItem, 'id'>) =>
    api.post<{ success: boolean; data: GalleryItem }>('/gallery', payload),
  update: (id: string, payload: Partial<GalleryItem>) =>
    api.put<{ success: boolean; data: GalleryItem }>(`/gallery/${id}`, payload),
  remove: (id: string) => api.delete(`/gallery/${id}`),
};

export const testimonialsApi = {
  getAll: () => api.get<{ success: boolean; data: Testimonial[] }>('/testimonials'),
  create: (payload: Omit<Testimonial, 'id'>) =>
    api.post<{ success: boolean; data: Testimonial }>('/testimonials', payload),
  remove: (id: string) => api.delete(`/testimonials/${id}`),
};

export const storeApi = {
  get: () => api.get<{ success: boolean; data: { settings: BrandContentState } | null }>('/store'),
  update: (settings: BrandContentState) => api.put('/store', { id: 1, settings }),
};

export default api;
