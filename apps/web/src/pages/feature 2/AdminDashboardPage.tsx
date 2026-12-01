import useCurrentUser from "@/hooks/auth/useCurrentUser";

export default function AdminDashboardPage() {
  const currentUserQuery = useCurrentUser();
  const user = currentUserQuery.data;

  let name = "";
  let role = "";

  if (user) {
    name = user.name;
    role = user.role;
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-[#102B55]">
          Welcome back, {name}
        </h1>
        <p className="mt-1 text-gray-500">Here is your admin dashboard</p>
      </header>

      <div className="rounded-2xl border bg-white p-6">
        <p className="text-sm text-gray-500">Signed in as</p>
        <p className="mt-1 font-semibold text-[#102B55]">{role}</p>
      </div>
    </div>
  );
}
