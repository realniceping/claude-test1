export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isSignature: boolean;
  isAvailable: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  id: number;
  quantity: number;
  price: number;
  productId: number;
  product: Product;
}

export interface Order {
  id: number;
  orderNumber: string;
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  status: string;
  totalAmount: number;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  totalItemsSold: number;
  ordersByStatus: { status: string; count: number }[];
  popularProducts: { product: Product; totalSold: number }[];
  recentOrders: Order[];
  revenueByDay: { date: string; revenue: number }[];
}

export interface AuthUser {
  id: number;
  email: string;
  name: string;
  role: string;
}
