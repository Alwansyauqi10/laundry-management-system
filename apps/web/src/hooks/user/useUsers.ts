import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";
import {
  createEmployee,
  deleteEmployee,
  getUsers,
  updateEmployee,
  type EmployeeData,
  type UserListParams,
} from "@/lib/feature 2/user.api";

const userKey = ["users"];

function getErrorMessage(error: unknown) {
  if (axios.isAxiosError(error) && error.response) {
    return error.response.data.message;
  }

  return "Something went wrong. Please try again.";
}

export function useUsers(params: UserListParams) {
  return useQuery({
    queryKey: [
      "users",
      params.page,
      params.search,
      params.role,
      params.sortBy,
      params.sortOrder,
    ],
    queryFn: function () {
      return getUsers(params);
    },
  });
}

export function useCreateEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: function (data: EmployeeData) {
      return createEmployee(data);
    },
    onSuccess: async function () {
      await queryClient.invalidateQueries({ queryKey: userKey });
      toast.success("Employee created successfully");
    },
    onError: function (error) {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useUpdateEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: function (input: { id: string; data: EmployeeData }) {
      return updateEmployee(input.id, input.data);
    },
    onSuccess: async function () {
      await queryClient.invalidateQueries({ queryKey: userKey });
      toast.success("Employee updated successfully");
    },
    onError: function (error) {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useDeleteEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: function (id: string) {
      return deleteEmployee(id);
    },
    onSuccess: async function () {
      await queryClient.invalidateQueries({ queryKey: userKey });
      toast.success("Employee deleted successfully");
    },
    onError: function (error) {
      toast.error(getErrorMessage(error));
    },
  });
}
