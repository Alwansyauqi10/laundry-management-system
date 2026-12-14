import api from "@/lib/axios";

export interface LaundryItem {
  id: string;
  code: string;
  name: string;
  createdAt: string;
}

export interface LaundryItemData {
  code: string;
  name: string;
}

export interface LaundryItemListMeta {
  page: number;
  take: number;
  total: number;
  totalPages: number;
}

export interface LaundryItemListParams {
  page: number;
  search: string;
  sortBy: string;
  sortOrder: string;
}

export const getLaundryItems = async (params: LaundryItemListParams) => {
  const response = await api.get<{
    data: LaundryItem[];
    meta: LaundryItemListMeta;
  }>("/laundry-items", {
    params: {
      page: params.page,
      take: 10,
      search: params.search,
      sortBy: params.sortBy,
      sortOrder: params.sortOrder,
    },
  });

  return response.data;
};

export const createLaundryItem = async (data: LaundryItemData) => {
  const response = await api.post<{ data: LaundryItem }>(
    "/laundry-items",
    data,
  );

  return response.data.data;
};

export const updateLaundryItem = async (id: string, data: LaundryItemData) => {
  const response = await api.patch<{ data: LaundryItem }>(
    "/laundry-items/" + id,
    data,
  );

  return response.data.data;
};

export const deleteLaundryItem = async (id: string) => {
  const response = await api.delete("/laundry-items/" + id);

  return response.data;
};
