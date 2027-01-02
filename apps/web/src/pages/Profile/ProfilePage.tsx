import Navbar from "@/components/Navbar";
import { NavLink, Outlet } from "react-router-dom";
import useCurrentUser from "@/hooks/auth/useCurrentUser";

const links = [
  { to: "/profile", label: "Profile", end: true },
  { to: "/profile/address", label: "Address", end: false },
  { to: "/profile/password", label: "Password", end: false },
  { to: "/profile/email", label: "Email", end: false },
  { to: "/profile/orders", label: "Order History", end: false },
];

function ProfileSidebar() {
  const { data: user } = useCurrentUser();

  const visibleLinks = links.filter(
    ({ to }) => to !== "/profile/email" || user?.provider === "CREDENTIAL",
  );

  return (
    <aside className="w-full shrink-0 border-b border-gray-100 bg-white px-4 py-4 md:w-64 md:border-b-0 md:border-r md:p-6">
      <h2 className="mb-4 text-lg font-bold text-[#102B55] md:mb-6 md:text-xl">
        Settings
      </h2>

      <nav className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:gap-2 md:overflow-visible md:pb-0">
        {visibleLinks.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `shrink-0 whitespace-nowrap rounded-xl px-4 py-3 text-sm font-medium transition md:block md:text-base ${
                isActive
                  ? "bg-blue-50 text-[#1557C0]"
                  : "text-gray-600 hover:bg-gray-50"
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default function ProfilePage() {
  return (
    <>
      <Navbar />

      <main className="min-h-[calc(100vh-80px)] bg-gray-50">
        <div className="mx-auto flex max-w-7xl flex-col md:flex-row">
          <ProfileSidebar />

          <section className="min-w-0 flex-1 p-4 md:p-10">
            <Outlet />
          </section>
        </div>
      </main>
    </>
  );
}
