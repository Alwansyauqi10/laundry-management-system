import { Route, Routes } from "react-router-dom";

// Feature 1
import ProtectedRoute from "@/components/ProtectedRoute";
import AddressPage from "@/pages/Address/AddressPage";
import ConfirmResetPasswordPage from "@/pages/Password/ConfirmResetPasswordPage";
import CreateAddressPage from "@/pages/Address/CreateAddressPage";
import FAQPage from "@/pages/Landing/FAQPage";
import ForgotPasswordPage from "@/pages/Password/ForgotPasswordPage";
import Home from "@/pages/Landing/HomePage";
import HowItWorksPage from "@/pages/Landing/HowItWorksPage";
import LoginPage from "@/pages/Auth/LoginPage";
import ProfileDetailPage from "@/pages/Profile/ProfileDetailPage";
import ProfilePage from "@/pages/Profile/ProfilePage";
import RegisterPage from "@/pages/Auth/RegisterPage";
import ServicesPage from "@/pages/Landing/ServicesPage";
import VerifyEmailPage from "@/pages/Email/VerifyEmailPage";
import EditAddressPage from "@/pages/Address/EditAddressPage";
import PasswordPage from "@/pages/Password/PasswordPage";
import EmailPage from "@/pages/Email/EmailPage";
import VerifyChangeEmailPage from "@/pages/Email/VerifyEmailChangePage";
import OrdersPage from "@/pages/Orders/OrdersPage";
import OrderTrackingPage from "@/pages/Orders/OrderTrackingPage";

// Feature 3
import DashboardLayout from "@/layouts/DashboardLayout";
import AttendancePage from "@/pages/feature 3/AttendancePage";
import DriverDashboardPage from "@/pages/feature 3/DriverDashboardPage";
import DriversPage from "@/pages/feature 3/DriversPage";
import WorkerDashboardPage from "@/pages/feature 3/WorkerDashboardPage";
import WorkersPage from "@/pages/feature 3/WorkersPage";

// feature 2
import AdminRoute from "@/components/AdminRoute";
import RoleRoute from "@/components/RoleRoute";
import AdminDashboardPage from "@/pages/AdminDashboardPage";
import AssignmentsPage from "@/pages/AssignmentsPage";
import AttendanceReportPage from "@/pages/AttendanceReportPage";
import LaundryItemsPage from "@/pages/LaundryItemsPage";
import OutletsPage from "@/pages/OutletsPage";
import UsersPage from "@/pages/UsersPage";
import AdminOrdersPage from "@/pages/AdminOrdersPage";
import CreateOrderPage from "@/pages/CreateOrderPage";
import OrderHistoryPage from "@/pages/OrderHistory/OrderHistoryPage";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Feature 1 - Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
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
          <Route path="orders" element={<OrderHistoryPage />} />
        </Route>

        {/* Orders Route */}
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/orders/:orderId" element={<OrderTrackingPage />} />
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
          <Route path="admin/orders" element={<AdminOrdersPage />} />
        </Route>
      </Route>
      <Route element={<AdminRoute roles={["OUTLET_ADMIN"]} />}>
        <Route element={<DashboardLayout />}>
          <Route path="admin/orders/create" element={<CreateOrderPage />} />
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
