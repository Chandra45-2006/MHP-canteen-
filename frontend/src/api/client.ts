/// <reference types="vite/client" />
import { FoodItem, CartItem } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Auth token management
export const authStore = {
  getToken: () => localStorage.getItem('mhp_token'),
  setToken: (token: string) => localStorage.setItem('mhp_token', token),
  clearToken: () => localStorage.removeItem('mhp_token'),
  getUser: () => {
    const u = localStorage.getItem('mhp_user');
    return u ? JSON.parse(u) : null;
  },
  setUser: (user: any) => localStorage.setItem('mhp_user', JSON.stringify(user)),
  clearUser: () => localStorage.removeItem('mhp_user'),
};

// Generic fetch wrapper
async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const token = authStore.getToken();
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }

  return response.json();
}

// Menu API
export const menuApi = {
  getItems: (params?: { category?: string; search?: string; veg?: boolean }) => {
    const queryParams = new URLSearchParams();
    if (params?.category && params.category !== 'All') {
      queryParams.append('category', params.category);
    }
    if (params?.search) {
      queryParams.append('search', params.search);
    }
    if (params?.veg !== undefined) {
      queryParams.append('veg', params.veg.toString());
    }
    const query = queryParams.toString();
    return fetchApi<{ items: FoodItem[]; total: number }>(`/menu${query ? `?${query}` : ''}`);
  },

  getCategories: () => fetchApi<{ categories: string[] }>('/menu/categories'),

  getItem: (id: string) => fetchApi<FoodItem>(`/menu/${id}`),
};

// Orders API
export interface Order {
  id: string;
  orderId: string;
  userId: any;
  userSnapshot?: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  items: CartItem[];
  subtotal: number;
  platformFee: number;
  tax: number;
  total: number;
  paymentMethod: string;
  preOrderTime?: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  createdAt: string;
  estimatedReadyAt: string;
}

export interface CreateOrderRequest {
  userId?: string;
  items: CartItem[];
  paymentMethod: string;
  preOrderTime?: string;
  tableId?: string;
}

export const ordersApi = {
  getOrders: (userId?: string) => {
    const query = userId ? `?userId=${userId}` : '';
    return fetchApi<{ orders: Order[] }>(`/orders${query}`);
  },

  getAllOrders: () => fetchApi<{ orders: Order[] }>('/orders/all'),

  getOrder: (id: string) => fetchApi<Order>(`/orders/${id}`),

  createOrder: (data: CreateOrderRequest) =>
    fetchApi<Order>('/orders', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateStatus: (id: string, status: Order['status']) =>
    fetchApi<Order>(`/orders/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),

  getStatus: (id: string) =>
    fetchApi<{
      id: string;
      status: Order['status'];
      estimatedReadyAt: string;
      createdAt: string;
    }>(`/orders/${id}/status`),
};

// Queue API
export interface QueueSlot {
  time: string;
  queue: number;
  wait: number;
  level: 'low' | 'medium' | 'high';
}

export interface QueueStatus {
  current: {
    queue: number;
    wait: number;
    level: 'low' | 'medium' | 'high';
  };
  slots: QueueSlot[];
}

export interface Table {
  id: string;
  number: string;
  zone: 'Family Zone' | 'Couple Zone' | 'Window Zone';
  capacity: number;
  status: 'available' | 'occupied' | 'reserved';
  proximity: string;
}

export interface TableReservation {
  id: string;
  orderId: string;
  tableId: string;
  table: Table;
  userId: string;
  reservationTime: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface ReserveTableRequest {
  orderId: string;
  tableId: string;
  userId: string;
}

export const queueApi = {
  getStatus: () => fetchApi<QueueStatus>('/queue'),
  getSlots: () => fetchApi<{ slots: QueueSlot[] }>('/queue/slots'),
};

export const tablesApi = {
  getTables: (params?: { zone?: string; status?: string }) => {
    const queryParams = new URLSearchParams();
    if (params?.zone && params.zone !== 'All') {
      queryParams.append('zone', params.zone);
    }
    if (params?.status) {
      queryParams.append('status', params.status);
    }
    const query = queryParams.toString();
    return fetchApi<{ tables: Table[]; total: number }>(`/tables${query ? `?${query}` : ''}`);
  },

  getTable: (id: string) => fetchApi<Table>(`/tables/${id}`),

  reserveTable: (data: ReserveTableRequest) =>
    fetchApi<TableReservation>('/tables/reserve', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getReservations: (userId?: string) => {
    const query = userId ? `?userId=${userId}` : '';
    return fetchApi<{ reservations: TableReservation[] }>(`/tables/reservations${query}`);
  },

  cancelReservation: (id: string) =>
    fetchApi<TableReservation>(`/tables/reservations/${id}/cancel`, {
      method: 'PUT',
    }),

  getZones: () => fetchApi<{ zones: string[] }>('/tables/zones'),
};

export default { menuApi, ordersApi, queueApi, tablesApi };

// Auth API
export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
}

export const authApi = {
  login: (email: string, password: string) =>
    fetchApi<{ token: string; user: AuthUser }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (data: { firstName: string; lastName: string; email: string; phone: string; password: string }) =>
    fetchApi<{ token: string; user: AuthUser }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  adminLogin: (email: string, password: string) =>
    fetchApi<{ token: string; user: AuthUser }>('/auth/admin-login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  changePassword: (currentPassword: string, newPassword: string) =>
    fetchApi<{ message: string }>('/auth/change-password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    }),

  forgotPassword: (email: string) =>
    fetchApi<{ message: string }>('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  resetPassword: (email: string, token: string, newPassword: string) =>
    fetchApi<{ message: string }>('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ email, token, newPassword }),
    }),

  me: () => fetchApi<{ user: AuthUser }>('/auth/me'),
};
