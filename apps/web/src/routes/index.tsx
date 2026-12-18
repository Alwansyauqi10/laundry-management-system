import { Route, Routes } from "react-router-dom";

// Feature 1
import ProtectedRoute from "@/components/ProtectedRoute";
import AddressPage from "@/pages/AddressPage";
import ConfirmResetPasswordPage from "@/pages/ConfirmResetPasswordPage";
import CreateAddressPage from "@/pages/CreateAddressPage";
import FAQPage from "@/pages/FAQPage";
import ForgotPasswordPage from "@/pages/ForgotPasswordPage";
import Home from "@/pages/HomePage";
import HowItWorksPage from "@/pages/HowItWorksPage";
import LoginPage from "@/pages/LoginPage";
import ProfileDetailPage from "@/pages/ProfileDetailPage";
import ProfilePage from "@/pages/ProfilePage";
import RegisterPage from "@/pages/RegisterPage";
import ReviewsPage from "@/pages/ReviewsPage";
import ServicesPage from "@/pages/ServicesPage";
import VerifyEmailPage from "@/pages/VerifyEmailPage";

// Feature 3
import DashboardLayout from "@/layouts/DashboardLayout";
import AttendancePage from "@/pages/feature 3/AttendancePage";
import DriversPage from "@/pages/feature 3/DriversPage";
import WorkerDashboardPage from "@/pages/feature 3/WorkerDashboardPage";
import DriverDashboardPage from "@/pages/feature 3/DriverDashboardPage";
import WorkersPage from "@/pages/feature 3/WorkersPage";

// feature 2
import AdminRoute from "@/components/AdminRoute";
import AdminDashboardPage from "@/pages/AdminDashboardPage";
import EditAddressPage from "@/pages/EditAddressPage";
import EmailPage from "@/pages/EmailPage";
import OrdersPage from "@/pages/OrdersPage";
import OutletsPage from "@/pages/OutletsPage";
import PasswordPage from "@/pages/PasswordPage";
import UsersPage from "@/pages/UsersPage";
import VerifyChangeEmailPage from "@/pages/VerifyEmailChangePage";
import RoleRoute from "@/components/RoleRoute";
import LaundryItemsPage from "@/pages/LaundryItemsPage";
import AttendanceReportPage from "@/pages/AttendanceReportPage";
import AssignmentsPage from "@/pages/AssignmentsPage";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Feature 1 - Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
      <Route path="/reviews" element={<ReviewsPage />} />
      <Route path="/faq" element={<FAQPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/verify-email" element={<VerifyEmailPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        {/* Profile Routes */}
        <Route path="/profile" element={<ProfilePage />}>
          <Route index element={<ProfileDetailPage />} />
          <Route path="address" element={<AddressPage />} />
          <Route path="address/create" element={<CreateAddressPage />} />
          <Route path="address/edit/:id" element={<EditAddressPage />} />
          <Route path="password" element={<PasswordPage />} />
          <Route path="email" element={<EmailPage />} />
          <Route
            path="verify-change-email"
            element={<VerifyChangeEmailPage />}
          />
        </Route>

        {/* Orders Route */}
        <Route path="/orders" element={<OrdersPage />} />
      </Route>
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route
        path="/confirm-reset-password"
        element={<ConfirmResetPasswordPage />}
      />

      {/* Feature 3 - Worker & Driver */}

      {/* Worker Routes */}
      <Route element={<RoleRoute allowedRoles={["WORKER"]} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/workers" element={<WorkerDashboardPage />} />
          <Route path="/workers/attendance" element={<AttendancePage />} />
          <Route path="/workers/management" element={<WorkersPage />} />
        </Route>
      </Route>

      {/* Driver Routes */}
      <Route element={<RoleRoute allowedRoles={["DRIVER"]} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/drivers" element={<DriverDashboardPage />} />
          <Route path="/drivers/attendance" element={<AttendancePage />} />
          <Route path="/drivers/management" element={<DriversPage />} />
        </Route>
      </Route>

      {/* Feature 2 - Admin Dashboard */}
      <Route element={<AdminRoute roles={["SUPER_ADMIN", "OUTLET_ADMIN"]} />}>
        <Route element={<DashboardLayout />}>
          <Route path="admin" element={<AdminDashboardPage />} />
        </Route>
      </Route>
      <Route element={<AdminRoute roles={["SUPER_ADMIN"]} />}>
        <Route element={<DashboardLayout />}>
          <Route path="users" element={<UsersPage />} />
          <Route path="outlets" element={<OutletsPage />} />
          <Route path="laundry-items" element={<LaundryItemsPage />} />
          <Route path="attendance-report" element={<AttendanceReportPage />} />
          <Route path="assignments" element={<AssignmentsPage />} />
        </Route>
      </Route>
      {/* 404 */}
      <Route path="*" element={<div>404 - Page Not Found</div>} />
    </Routes>
  );
}
