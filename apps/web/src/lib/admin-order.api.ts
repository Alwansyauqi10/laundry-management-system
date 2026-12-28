import api from "@/lib/axios";

export interface AdminOrderStep {
  step: string;
  employeeName: string;
  status: string;
  startedAt: string;
  completedAt: string | null;
}

export interface AdminOrder {
  id: string;
  invoiceNumber: string;
  status: string;
  confirmedAt: string | null;
  createdAt: string;
  customerName: string;
  outlet: {
    id: string;
    name: string;
  };
  steps: AdminOrderStep[];
}

export interface AdminOrderListMeta {
  page: number;
  take: number;
  total: number;
  totalPages: number;
}

export interface AdminOrderListParams {
  page: number;
  search: string;
  outletId: string;
  status: string;
  date: string;
}

export const getAdminOrders = async (params: AdminOrderListParams) => {
  let outletId: string | undefined = undefined;
  let status: string | undefined = undefined;
  let date: string | undefined = undefined;

  if (params.outletId !== "") {
    outletId = params.outletId;
  }

  if (params.status !== "") {
    status = params.status;
  }

  if (params.date !== "") {
    date = params.date;
  }

  const response = await api.get<{
    data: AdminOrder[];
    meta: AdminOrderListMeta;
  }>("/admin/orders", {
    params: {
      page: params.page,
      take: 10,
      search: params.search,
      outletId: outletId,
      status: status,
      date: date,
    },
  });

  return response.data;
};
