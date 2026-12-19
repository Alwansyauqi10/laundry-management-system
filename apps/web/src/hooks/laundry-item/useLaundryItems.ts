import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";
import {
  createLaundryItem,
  deleteLaundryItem,
  getLaundryItems,
  updateLaundryItem,
  type LaundryItemData,
  type LaundryItemListParams,
} from "@/lib/laundry-item.api";

const laundryItemKey = ["laundry-items"];

function getErrorMessage(error: unknown) {
  if (axios.isAxiosError(error) && error.response) {
    return error.response.data.message;
  }

  return "Something went wrong. Please try again.";
}

export function useLaundryItems(params: LaundryItemListParams) {
  return useQuery({
    queryKey: [
      "laundry-items",
      params.page,
      params.search,
      params.sortBy,
      params.sortOrder,
    ],
    queryFn: function () {
      return getLaundryItems(params);
    },
  });
}

export function useCreateLaundryItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: function (data: LaundryItemData) {
      return createLaundryItem(data);
    },
    onSuccess: async function () {
      await queryClient.invalidateQueries({ queryKey: laundryItemKey });
      toast.success("Laundry item created successfully");
    },
    onError: function (error) {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useUpdateLaundryItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: function (input: { id: string; data: LaundryItemData }) {
      return updateLaundryItem(input.id, input.data);
    },
    onSuccess: async function () {
      await queryClient.invalidateQueries({ queryKey: laundryItemKey });
      toast.success("Laundry item updated successfully");
    },
    onError: function (error) {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useDeleteLaundryItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: function (id: string) {
      return deleteLaundryItem(id);
    },
    onSuccess: async function () {
      await queryClient.invalidateQueries({ queryKey: laundryItemKey });
      toast.success("Laundry item deleted successfully");
    },
    onError: function (error) {
      toast.error(getErrorMessage(error));
    },
  });
}
