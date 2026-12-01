import { Outlet, useLocation } from "react-router-dom";

import Sidebar from "../components/dashboard/Sidebar";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import {
  dashboardSidebarMenu,
  type DashboardSidebarMenuItem,
} from "../components/dashboard/DashboardSidebarMenu";
import useCurrentUser from "../hooks/auth/useCurrentUser";

function formatRole(role: string) {
  if (role === "SUPER_ADMIN") {
    return "Super Admin";
  }

  if (role === "OUTLET_ADMIN") {
    return "Outlet Admin";
  }

  if (role === "WORKER") {
    return "Worker";
  }

  if (role === "DRIVER") {
    return "Driver";
  }

  return "Customer";
}

const DashboardLayout = () => {
  const location = useLocation();
  const currentUserQuery = useCurrentUser();
  const user = currentUserQuery.data;

  let role = "";
  let userName = "Guest";
  let userRole = "Not signed in";

  if (user) {
    role = user.role;
    userName = user.name;
    userRole = formatRole(user.role);
  }

  const visibleMenuItems: DashboardSidebarMenuItem[] = [];
  let title = "Dashboard";

  for (const item of dashboardSidebarMenu) {
    if (!item.roles || item.roles.includes(role)) {
      visibleMenuItems.push(item);
    }

    if (location.pathname.startsWith(item.path)) {
      title = item.label;
    }
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar menuItems={visibleMenuItems} />

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <DashboardHeader
          title={title}
          breadcrumb={userRole}
          userName={userName}
          userRole={userRole}
        />

        {/* Page Content */}
        <main className="flex-1 p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
