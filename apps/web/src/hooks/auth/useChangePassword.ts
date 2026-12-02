import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import axios from "axios";
import api from "@/lib/axios";
import type { ChangePasswordSchema } from "@/Schema/feature 1/change-password";

async function changePassword(values: ChangePasswordSchema) {
  const response = await api.patch("/auth/change-password", values);
  return response.data;
}

function getErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || "Password change failed";
  }
  return "Something went wrong. Please try again.";
}

export default function useChangePassword() {
  return useMutation({
    mutationFn: changePassword,
    onSuccess: () => {
      toast.success("Password changed successfully");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
