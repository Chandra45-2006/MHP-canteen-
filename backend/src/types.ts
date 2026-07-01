export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  isVeg: boolean;
}

export interface CartItem extends FoodItem {
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  subtotal: number;
  platformFee: number;
  tax: number;
  total: number;
  paymentMethod: string;
  preOrderTime?: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed';
  createdAt: string;
  estimatedReadyAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'staff' | 'admin';
}

export interface QueueSlot {
  time: string;
  queue: number;
  wait: number;
  level: 'low' | 'medium' | 'high';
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
