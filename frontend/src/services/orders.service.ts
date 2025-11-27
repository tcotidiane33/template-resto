import api from './api';

export interface OrderItem {
  productId: string;
  quantity: number;
  specialInstructions?: string;
}

export interface DeliveryAddress {
  street: string;
  city: string;
  district: string;
  postalCode?: string;
  coordinates?: { lat: number; lng: number };
}

export interface CreateOrderDto {
  type: 'delivery' | 'takeaway' | 'dine_in';
  items: OrderItem[];
  deliveryAddress?: DeliveryAddress;
  paymentMethod?: string;
  notes?: string;
}

export interface Order {
  id: string;
  userId: string;
  orderNumber: string;
  type: string;
  status: string;
  totalAmount: number;
  deliveryFee: number;
  deliveryAddress?: DeliveryAddress;
  paymentMethod: string;
  paymentStatus: string;
  notes?: string;
  items: Array<{
    id: string;
    productId: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
    specialInstructions?: string;
    product: {
      id: string;
      name: string;
      imageUrl?: string;
    };
  }>;
  createdAt: string;
  updatedAt: string;
}

export const ordersService = {
  create: async (data: CreateOrderDto): Promise<Order> => {
    const response = await api.post<Order>('/orders', data);
    return response.data;
  },

  getAll: async (): Promise<Order[]> => {
    const response = await api.get<Order[]>('/orders');
    return response.data;
  },

  getOne: async (id: string): Promise<Order> => {
    const response = await api.get<Order>(`/orders/${id}`);
    return response.data;
  },

  updateStatus: async (id: string, status: string): Promise<Order> => {
    const response = await api.put<Order>(`/orders/${id}/status`, { status });
    return response.data;
  },

  cancel: async (id: string): Promise<Order> => {
    const response = await api.post<Order>(`/orders/${id}/cancel`);
    return response.data;
  },
};

