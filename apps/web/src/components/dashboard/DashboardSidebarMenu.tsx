import {
  ClipboardCheck,
  LayoutDashboard,
  Shirt,
  Truck,
  Users,
  Store
} from "lucide-react";

export const dashboardSidebarMenu = [
  {
    label: "Dashboard",
    path: "/admin",
    icon: LayoutDashboard,
    roles: ["SUPER_ADMIN", "OUTLET_ADMIN"],
  },
  {
    label: "User Management",
    path: "/users",
    icon: Users,
    roles: ["SUPER_ADMIN"],
  },
  {
    label: "Outlet Management",
    path: "/outlets",
    icon: Store,
    roles: ["SUPER_ADMIN"],
  },
  {
    label: "Attendance",
    path: "/attendance",
    icon: ClipboardCheck,
  },
  {
    label: "Worker Management",
    path: "/workers",
    icon: Shirt,
  },
  {
    label: "Driver Management",
    path: "/drivers",
    icon: Truck,
  },
];

export type DashboardSidebarMenuItem = {
  label: string;
  path: string;
  icon: React.ComponentType<{
    size?: number;
    className?: string;
  }>;
  roles?: string[];
};
