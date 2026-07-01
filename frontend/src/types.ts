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

export interface User {
  name: string;
  email: string;
  avatar: string;
}
