import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  avatar: string | null;
  role: string;
  isVerified: boolean;
  provider: "CREDENTIAL" | "GOOGLE";
};

async function fetchCurrentUser(): Promise<CurrentUser> {
  const response = await api.get<{ user: CurrentUser }>("/auth/me");
  return response.data.user;
}

export default function useCurrentUser() {
  return useQuery({
    queryKey: ["auth", "me"],
    queryFn: fetchCurrentUser,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}
