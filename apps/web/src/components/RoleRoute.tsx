
import { isAxiosError } from "axios";
import { Link, Navigate, Outlet } from "react-router-dom";
import useCurrentUser from "@/hooks/auth/useCurrentUser";

interface RoleRouteProps {
  allowedRoles: string[];
}

export default function RoleRoute({ allowedRoles }: RoleRouteProps) {
  const currentUserQuery = useCurrentUser();
  const user = currentUserQuery.data;

  if (currentUserQuery.isLoading) {
    return (
      <div className="p-8 text-center">
        Checking your session...
      </div>
    );
  }

  if (
    isAxiosError(currentUserQuery.error) &&
    currentUserQuery.error.response?.status === 401
  ) {
    return <Navigate to="/login" replace />;
  }

  if (currentUserQuery.error || !user) {
    return (
      <div className="p-8 text-center">
        Unable to check your session. Please try again later.
      </div>
    );
  }

  if (!allowedRoles.includes(user.role)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md rounded-2xl border bg-white p-8 text-center">
          <h1 className="text-2xl font-bold text-[#102B55]">
            Access denied
          </h1>

          <p className="mt-2 text-gray-500">
            You don't have permission to access this page.
          </p>

          <Link
            to="/"
            className="mt-6 inline-block font-medium text-[#1557C0] hover:underline"
          >
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return <Outlet />;
}
