export interface PickupRequest {
  id: string;
  invoiceNumber: string;
  customerName: string;
}

export interface CreateOrderItem {
  laundryItemId: string;
  quantity: number;
}

export interface CreateOrderData {
  orderId: string;
  totalWeight: number;
  items: CreateOrderItem[];
}
