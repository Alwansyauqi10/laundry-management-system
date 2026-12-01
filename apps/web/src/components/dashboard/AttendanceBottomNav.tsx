
import { NavLink } from "react-router-dom";
import {
  Home,
  CalendarCheck,
  ClipboardList,
  UserRound,
} from "lucide-react";

const menuItems = [
  {
    label: "Home",
    path: "/",
    icon: Home,
    end: true,
  },
  {
    label: "Attendance",
    path: "/attendance",
    icon: CalendarCheck,
  },
  {
    label: "Tasks",
    path: "/tasks",
    icon: ClipboardList,
  },
  {
    label: "Profile",
    path: "/profile",
    icon: UserRound,
  },
];

const AttendanceBottomNav = () => {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_15px_rgba(15,23,42,0.05)] md:hidden">
      <div className="mx-auto flex h-16 max-w-lg items-center justify-around px-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `flex flex-1 flex-col items-center justify-center gap-1 transition-colors ${
                  isActive
                    ? "text-[#0F4C81]"
                    : "text-slate-400 hover:text-[#0F4C81]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={21}
                    strokeWidth={isActive ? 2.5 : 1.8}
                  />

                  <span
                    className={`text-[10px] ${
                      isActive
                        ? "font-semibold"
                        : "font-medium"
                    }`}
                  >
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default AttendanceBottomNav;
