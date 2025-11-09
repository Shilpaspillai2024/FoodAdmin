export interface User {
  _id?: string;
  name: string;
  email: string;
  mobile: string;
}

export interface Category {
  _id?: string;
  name: string;
  description: string;
}

export interface Product {
  _id?: string;
  name: string;
  categoryId: string | Category;
  price: number;
  status?: string;
}

export interface OrderItem {
  productId: string | Product;
  quantity: number;
  price?: number;
}

export interface Order {
  _id?: string;
  userId: string | User;
  items: OrderItem[];
  totalAmount: number;
  orderDate: string;
}

export interface DashboardStats {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
}