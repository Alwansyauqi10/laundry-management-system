
import { ClipboardCheck, Truck } from "lucide-react";
import { Link } from "react-router-dom";

const DriverDashboardPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Driver Dashboard</h1>
        <p className="text-slate-500">
          Welcome back! Here's your activity overview.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Link
          to="/drivers/attendance"
          className="rounded-xl border bg-white p-6 shadow-sm hover:shadow-md"
        >
          <ClipboardCheck size={28} className="mb-4 text-blue-600" />
          <h2 className="font-semibold">Attendance</h2>
          <p className="mt-2 text-sm text-slate-500">
            View your attendance and working schedule.
          </p>
        </Link>

        <Link
          to="/drivers/management"
          className="rounded-xl border bg-white p-6 shadow-sm hover:shadow-md"
        >
          <Truck size={28} className="mb-4 text-blue-600" />
          <h2 className="font-semibold">Driver Management</h2>
          <p className="mt-2 text-sm text-slate-500">
            Manage your pickup and delivery requests.
          </p>
        </Link>
      </div>
    </div>
  );
};

export default DriverDashboardPage;
