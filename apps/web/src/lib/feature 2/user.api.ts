import api from "@/lib/axios";

export type UserRole =
  | "CUSTOMER"
  | "SUPER_ADMIN"
  | "OUTLET_ADMIN"
  | "WORKER"
  | "DRIVER";

export type EmployeeRole = "OUTLET_ADMIN" | "WORKER" | "DRIVER";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: UserRole;
  isVerified: boolean;
  createdAt: string;
}

export interface EmployeeData {
  name: string;
  email: string;
  role: EmployeeRole;
  phone?: string;
  password?: string;
}

export interface UserListMeta {
  page: number;
  take: number;
  total: number;
  totalPages: number;
}

export interface UserListParams {
  page: number;
  search: string;
  role: string;
  sortBy: string;
  sortOrder: string;
}

export const getUsers = async (params: UserListParams) => {
  const query: Record<string, string | number> = {
    page: params.page,
    take: 10,
    search: params.search,
    sortBy: params.sortBy,
    sortOrder: params.sortOrder,
  };

  if (params.role !== "") {
    query.role = params.role;
  }

  const response = await api.get<{ data: User[]; meta: UserListMeta }>(
    "/users",
    { params: query },
  );

  return response.data;
};

export const createEmployee = async (data: EmployeeData) => {
  const response = await api.post<{ data: User }>("/users", data);

  return response.data.data;
};

export const updateEmployee = async (id: string, data: EmployeeData) => {
  const response = await api.patch<{ data: User }>("/users/" + id, data);

  return response.data.data;
};

export const deleteEmployee = async (id: string) => {
  const response = await api.delete("/users/" + id);

  return response.data;
};