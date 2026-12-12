
import { Outlet, useLocation } from "react-router-dom";

import Sidebar from "../components/dashboard/Sidebar";
import DashboardHeader from "../components/dashboard/DashboardHeader";

import {
  dashboardSidebarMenu,
  type DashboardSidebarMenuItem,
} from "../components/dashboard/DashboardSidebarMenu";

import useCurrentUser from "../hooks/auth/useCurrentUser";

function formatRole(role: string) {
  if (role === "SUPER_ADMIN") return "Super Admin";
  if (role === "OUTLET_ADMIN") return "Outlet Admin";
  if (role === "WORKER") return "Worker";
  if (role === "DRIVER") return "Driver";

  return "Customer";
}

const DashboardLayout = () => {
  const location = useLocation();

  const currentUserQuery = useCurrentUser();
  const user = currentUserQuery.data;

  // Loading current user
  if (currentUserQuery.isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Checking your session...
      </div>
    );
  }

  // User information
  const role = user?.role ?? "";
  const userName = user?.name ?? "Guest";
  const userRole = user ? formatRole(user.role) : "Not signed in";

  // Filter sidebar menu based on user role
  const visibleMenuItems: DashboardSidebarMenuItem[] =
    dashboardSidebarMenu.filter((item) => {
      return item.roles?.includes(role);
    });

  // Get current page title
  const currentMenu = visibleMenuItems
    .filter((item) => {
      return (
        location.pathname === item.path ||
        location.pathname.startsWith(`${item.path}/`)
      );
    })
    .sort((a, b) => b.path.length - a.path.length)[0];

  const title = currentMenu?.label ?? "Dashboard";

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar menuItems={visibleMenuItems} />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader
          title={title}
          breadcrumb={userRole}
          userName={userName}
          userRole={userRole}
        />

        <main className="flex-1 p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
