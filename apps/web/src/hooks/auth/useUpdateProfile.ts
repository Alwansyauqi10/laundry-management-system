import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import axios from "axios";
import api from "@/lib/axios";

type UpdateProfileData = {
  name: string;
  phone?: string;
};

async function updateProfile(values: UpdateProfileData) {
  const response = await api.patch("/auth/profile", values);
  return response.data;
}

function getErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || "Profile update failed";
  }
  return "Something went wrong. Please try again.";
}

export default function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProfile,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["auth", "me"] });
      toast.success("Profile updated successfully");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
