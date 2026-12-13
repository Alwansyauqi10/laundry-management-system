
import { ClipboardCheck, Shirt } from "lucide-react";
import { Link } from "react-router-dom";

const WorkerDashboardPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Worker Dashboard</h1>
        <p className="text-slate-500">
          Welcome back! Here's your activity overview.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Link
          to="/workers/attendance"
          className="rounded-xl border bg-white p-6 shadow-sm hover:shadow-md"
        >
          <ClipboardCheck size={28} className="mb-4 text-blue-600" />
          <h2 className="font-semibold">Attendance</h2>
          <p className="mt-2 text-sm text-slate-500">
            View your attendance and working schedule.
          </p>
        </Link>

        <Link
          to="/workers/management"
          className="rounded-xl border bg-white p-6 shadow-sm hover:shadow-md"
        >
          <Shirt size={28} className="mb-4 text-blue-600" />
          <h2 className="font-semibold">Worker Management</h2>
          <p className="mt-2 text-sm text-slate-500">
            View and manage your assigned laundry tasks.
          </p>
        </Link>
      </div>
    </div>
  );
};

export default WorkerDashboardPage;
