import api from "@/lib/axios";

export interface Outlet {
  id: string;
  code: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  serviceRadiusKm: number;
  pricePerKg: number;
  phone: string | null;
  createdAt: string;
}

export interface OutletData {
  code: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  serviceRadiusKm: number;
  pricePerKg: number;
  phone?: string;
}

export interface OutletListMeta {
  page: number;
  take: number;
  total: number;
  totalPages: number;
}

export interface OutletListParams {
  page: number;
  search: string;
  sortBy: string;
  sortOrder: string;
}

export const getOutlets = async (params: OutletListParams) => {
  const response = await api.get<{ data: Outlet[]; meta: OutletListMeta }>(
    "/outlets",
    {
      params: {
        page: params.page,
        take: 10,
        search: params.search,
        sortBy: params.sortBy,
        sortOrder: params.sortOrder,
      },
    },
  );

  return response.data;
};

export const createOutlet = async (data: OutletData) => {
  const response = await api.post<{ data: Outlet }>("/outlets", data);

  return response.data.data;
};

export const updateOutlet = async (id: string, data: OutletData) => {
  const response = await api.patch<{ data: Outlet }>("/outlets/" + id, data);

  return response.data.data;
};

export const deleteOutlet = async (id: string) => {
  const response = await api.delete("/outlets/" + id);

  return response.data;
};