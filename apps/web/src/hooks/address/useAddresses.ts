import {
  createAddress,
  deleteAddress,
  getAddresses,
  updateAddress,
  type CreateAddressData,
} from "@/lib//address.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

const addressKey = ["addresses"];

export function useAddresses() {
  return useQuery({
    queryKey: addressKey,
    queryFn: getAddresses,
  });
}

export function useCreateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateAddressData) => createAddress(data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: addressKey });
      toast.success("Address saved successfully");
    },
    onError: () => toast.error("Failed to save address"),
  });
}

export function useDeleteAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteAddress(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: addressKey });
      toast.success("Address deleted successfully");
    },
    onError: () => toast.error("Failed to delete address"),
  });
}
export function useUpdateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateAddressData }) =>
      updateAddress(id, data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: addressKey });
      toast.success("Address updated successfully");
    },
    onError: () => toast.error("Failed to update address"),
  });
}
