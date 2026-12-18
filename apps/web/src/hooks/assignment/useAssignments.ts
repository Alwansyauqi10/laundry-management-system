import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";
import {
  assignEmployee,
  getEmployees,
  getOutletOptions,
  unassignEmployee,
  type AssignData,
  type EmployeeListParams,
} from "@/lib/assignment.api";

const assignmentKey = ["assignments"];

function getErrorMessage(error: unknown) {
  if (axios.isAxiosError(error) && error.response) {
    return error.response.data.message;
  }

  return "Something went wrong. Please try again.";
}

export function useEmployees(params: EmployeeListParams) {
  return useQuery({
    queryKey: [
      "assignments",
      params.page,
      params.search,
      params.role,
      params.outletId,
    ],
    queryFn: function () {
      return getEmployees(params);
    },
  });
}

export function useOutletOptions() {
  return useQuery({
    queryKey: ["outlets", "options"],
    queryFn: getOutletOptions,
  });
}

export function useAssignEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: function (data: AssignData) {
      return assignEmployee(data);
    },
    onSuccess: async function () {
      await queryClient.invalidateQueries({ queryKey: assignmentKey });
      toast.success("Employee assigned successfully");
    },
    onError: function (error) {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useUnassignEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: function (userId: string) {
      return unassignEmployee(userId);
    },
    onSuccess: async function () {
      await queryClient.invalidateQueries({ queryKey: assignmentKey });
      toast.success("Employee removed from outlet");
    },
    onError: function (error) {
      toast.error(getErrorMessage(error));
    },
  });
}
