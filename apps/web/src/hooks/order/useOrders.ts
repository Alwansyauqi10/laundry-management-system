import {
  createOrder,
  getOrderById,
  getOrders,
  type CreateOrderData,
} from "@/lib/order.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

const orderKey = ["orders"];

export function useOrders(page = 1, limit = 5) {
  return useQuery({
    queryKey: [...orderKey, "list", page, limit],
    queryFn: () => getOrders(page, limit),
    placeholderData: (previousData) => previousData,
  });
}

export function useOrderById(id: string) {
  return useQuery({
    queryKey: [...orderKey, id],
    queryFn: () => getOrderById(id),
    enabled: Boolean(id),
    refetchInterval: 10000,
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateOrderData) => createOrder(data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: orderKey });
      toast.success("Pickup request submitted successfully");
    },
    onError: () => toast.error("Failed to submit pickup request"),
  });
}
