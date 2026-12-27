import { useQuery } from "@tanstack/react-query";
import {
  getAdminOrders,
  type AdminOrderListParams,
} from "@/lib/admin-order.api";

export function useAdminOrders(params: AdminOrderListParams) {
  return useQuery({
    queryKey: [
      "admin-orders",
      params.page,
      params.search,
      params.outletId,
      params.status,
      params.date,
    ],
    queryFn: function () {
      return getAdminOrders(params);
    },
  });
}
