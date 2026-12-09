import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";
import {
  createOutlet,
  deleteOutlet,
  getOutlets,
  updateOutlet,
  type OutletData,
  type OutletListParams,
} from "@/lib/outlet.api";

const outletKey = ["outlets"];

function getErrorMessage(error: unknown) {
  if (axios.isAxiosError(error) && error.response) {
    return error.response.data.message;
  }

  return "Something went wrong. Please try again.";
}

export function useOutlets(params: OutletListParams) {
  return useQuery({
    queryKey: [
      "outlets",
      params.page,
      params.search,
      params.sortBy,
      params.sortOrder,
    ],
    queryFn: function () {
      return getOutlets(params);
    },
  });
}

export function useCreateOutlet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: function (data: OutletData) {
      return createOutlet(data);
    },
    onSuccess: async function () {
      await queryClient.invalidateQueries({ queryKey: outletKey });
      toast.success("Outlet created successfully");
    },
    onError: function (error) {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useUpdateOutlet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: function (input: { id: string; data: OutletData }) {
      return updateOutlet(input.id, input.data);
    },
    onSuccess: async function () {
      await queryClient.invalidateQueries({ queryKey: outletKey });
      toast.success("Outlet updated successfully");
    },
    onError: function (error) {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useDeleteOutlet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: function (id: string) {
      return deleteOutlet(id);
    },
    onSuccess: async function () {
      await queryClient.invalidateQueries({ queryKey: outletKey });
      toast.success("Outlet deleted successfully");
    },
    onError: function (error) {
      toast.error(getErrorMessage(error));
    },
  });
}
