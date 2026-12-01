import { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { isAxiosError } from "axios";
import { toast } from "sonner";
import useCurrentUser from "@/hooks/auth/useCurrentUser";

function isUnauthorized(error: unknown) {
  return isAxiosError(error) && error.response?.status === 401;
}

function SessionLoading() {
  return <div className="p-8 text-center">Checking your session...</div>;
}

function SessionError() {
  return (
    <div className="p-8 text-center">
      Unable to check your session. Please try again later.
    </div>
  );
}

export default function ProtectedRoute() {
  const { data: user, isLoading, error } = useCurrentUser();

  useEffect(() => {
    if (isUnauthorized(error)) toast.error("Please log in to continue");
  }, [error]);

  if (isLoading) return <SessionLoading />;
  if (isUnauthorized(error) || !user) return <Navigate to="/" replace />;
  if (error) return <SessionError />;
  return <Outlet />;
}
