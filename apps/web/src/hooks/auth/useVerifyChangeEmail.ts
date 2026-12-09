import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import axios from "axios";
import api from "@/lib/axios";

async function verifyChangeEmail(code: string) {
  const response = await api.post("/auth/verify-change-email", { code });
  return response.data;
}

function getErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || "Email verification failed";
  }
  return "Something went wrong. Please try again.";
}

export default function useVerifyChangeEmail() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: verifyChangeEmail,
    onSuccess: () => {
      queryClient.clear();
      toast.success("Email changed successfully. Please log in again.");
      navigate("/login", { replace: true });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
