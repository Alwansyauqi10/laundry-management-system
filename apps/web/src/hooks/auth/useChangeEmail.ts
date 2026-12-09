import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import axios from "axios";
import api from "@/lib/axios";

async function requestChangeEmail(email: string) {
  const response = await api.post("/auth/change-email", { email });
  return response.data;
}

function getErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || "Unable to change email";
  }
  return "Something went wrong. Please try again.";
}

export default function useChangeEmail() {
  return useMutation({
    mutationFn: requestChangeEmail,
    onSuccess: () => {
      toast.success("Verification code sent to your new email");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}
