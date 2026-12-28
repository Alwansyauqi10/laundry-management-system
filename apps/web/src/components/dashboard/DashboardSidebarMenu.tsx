import {
  ClipboardCheck,
  LayoutDashboard,
  Shirt,
  Truck,
  Users,
  Store,
  Tags,
  CalendarCheck,
  UserCog,
  ClipboardList,
  PackagePlus,
} from "lucide-react";

export const dashboardSidebarMenu = [
  {
    label: "Dashboard",
    path: "/admin",
    icon: LayoutDashboard,
    roles: ["SUPER_ADMIN", "OUTLET_ADMIN"],
  },
  {
    label: "Order Management",
    path: "/admin/orders",
    icon: ClipboardList,
    roles: ["SUPER_ADMIN", "OUTLET_ADMIN"],
  },
  {
    label: "Create Order",
    path: "/admin/orders/create",
    icon: PackagePlus,
    roles: ["OUTLET_ADMIN"],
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
    label: "Laundry Items",
    path: "/laundry-items",
    icon: Tags,
    roles: ["SUPER_ADMIN"],
  },
  {
    label: "Employee Assignment",
    path: "/assignments",
    icon: UserCog,
    roles: ["SUPER_ADMIN"],
  },
  // Attendance Report
  {
    label: "Attendance Report",
    path: "/attendance-report",
    icon: CalendarCheck,
    roles: ["SUPER_ADMIN"],
  },

  // Worker
  {
    label: "Dashboard",
    path: "/workers",
    icon: LayoutDashboard,
    roles: ["WORKER"],
  },
  {
    label: "Attendance",
    path: "/workers/attendance",
    icon: ClipboardCheck,
    roles: ["WORKER"],
  },
  {
    label: "Worker Management",
    path: "/workers/management",
    icon: Shirt,
    roles: ["WORKER"],
  },

  // Driver
  {
    label: "Dashboard",
    path: "/drivers",
    icon: LayoutDashboard,
    roles: ["DRIVER"],
  },
  {
    label: "Attendance",
    path: "/drivers/attendance",
    icon: ClipboardCheck,
    roles: ["DRIVER"],
  },
  {
    label: "Driver Management",
    path: "/drivers/management",
    icon: Truck,
    roles: ["DRIVER"],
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
