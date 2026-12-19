import api from "@/lib/axios";
import type { Outlet } from "@/lib/outlet.api";
import type { EmployeeRole } from "@/lib/user.api";

export interface EmployeeOutlet {
  id: string;
  code: string;
  name: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: EmployeeRole;
  outlet: EmployeeOutlet | null;
}

export interface EmployeeListMeta {
  page: number;
  take: number;
  total: number;
  totalPages: number;
}

export interface EmployeeListParams {
  page: number;
  search: string;
  role: string;
  outletId: string;
}

export interface AssignData {
  userId: string;
  outletId: string;
}

export const getEmployees = async (params: EmployeeListParams) => {
  let role: string | undefined = undefined;
  let outletId: string | undefined = undefined;

  if (params.role !== "") {
    role = params.role;
  }

  if (params.outletId !== "") {
    outletId = params.outletId;
  }

  const response = await api.get<{
    data: Employee[];
    meta: EmployeeListMeta;
  }>("/assignments", {
    params: {
      page: params.page,
      take: 10,
      search: params.search,
      role: role,
      outletId: outletId,
    },
  });

  return response.data;
};

export const getOutletOptions = async () => {
  const response = await api.get<{ data: Outlet[] }>("/outlets", {
    params: { page: 1, take: 100, sortBy: "name", sortOrder: "asc" },
  });

  return response.data.data;
};

export const assignEmployee = async (data: AssignData) => {
  const response = await api.post("/assignments", data);

  return response.data;
};

export const unassignEmployee = async (userId: string) => {
  const response = await api.delete("/assignments/" + userId);

  return response.data;
};
