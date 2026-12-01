import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import axios from "axios";
import api from "@/lib/axios";

async function uploadProfilePicture(file: File) {
  const formData = new FormData();
  formData.append("avatar", file);

  const response = await api.post("/auth/profile/avatar", formData);
  return response.data;
}

function getErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || "Image upload failed";
  }
  return "Something went wrong. Please try again.";
}

export default function useUploadProfilePicture() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadProfilePicture,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["auth", "me"] });
      toast.success("Profile picture updated successfully");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
