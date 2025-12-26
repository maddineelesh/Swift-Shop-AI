
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface User {
  username: string;
  role: 'user' | 'admin';
}

export interface RegisteredUser extends User {
  password: string;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  itemCount: number;
  status: 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered';
  items: CartItem[];
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
  isVerified: boolean;
}

export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
}

export type Category = string;
