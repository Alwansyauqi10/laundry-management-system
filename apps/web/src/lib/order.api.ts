import api from "@/lib/axios";

export type OrderStatus =
  | "WAITING_FOR_PICKUP"
  | "ON_THE_WAY_TO_OUTLET"
  | "ARRIVED_AT_OUTLET"
  | "WASHING"
  | "IRONING"
  | "PACKING"
  | "WAITING_FOR_PAYMENT"
  | "READY_FOR_DELIVERY"
  | "ON_DELIVERY"
  | "RECEIVED_BY_CUSTOMER";

export interface CreateOrderData {
  addressId: string;
  outletId: string;
  pickupRecipientName: string;
  pickupScheduleAt: string;
  notes?: string;
}

export interface OrderStatusHistory {
  id: string;
  orderId: string;
  changedById: string | null;
  status: OrderStatus;
  createdAt: string;
}

export interface Order {
  id: string;
  invoiceNumber: string;
  customerId: string;
  addressId: string;
  pickupRecipientName: string | null;
  outletId: string;
  pickupScheduleAt: string;
  statusHistories?: OrderStatusHistory[];
  notes: string | null;
  totalWeight: string | null;
  pricePerKg: string | null;
  subTotal: string | null;
  deliveryFee: string | null;
  totalAmount: string | null;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  address?: {
    id: string;
    label: string;
    recipient: string;
    phone: string;
    address: string;
    province: string;
    city: string;
    district: string;
    postalCode: string;
  };
  outlet?: {
    id: string;
    code: string;
    name: string;
    address: string;
  };
}

export interface OrderPagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  limit: number;
}

export interface GetOrdersResponse {
  orders: Order[];
  pagination: OrderPagination;
}

export const createOrder = async (data: CreateOrderData) => {
  const response = await api.post<{ order: Order }>("/orders", data);
  return response.data.order;
};

export const getOrders = async (
  page = 1,
  limit = 5,
): Promise<GetOrdersResponse> => {
  const response = await api.get<GetOrdersResponse>("/orders", {
    params: { page, limit },
  });

  return response.data;
};

export const getOrderById = async (id: string) => {
  const response = await api.get<{ order: Order }>(`/orders/${id}`);
  return response.data.order;
};
