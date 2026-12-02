import { Routes, Route } from "react-router-dom";

// Feature 1
import Home from "@/pages/feature 1/HomePage";
import ServicesPage from "@/pages/feature 1/ServicesPage";
import HowItWorksPage from "@/pages/feature 1/HowItWorksPage";
import FAQPage from "@/pages/feature 1/FAQPage";
import ReviewsPage from "@/pages/feature 1/ReviewsPage";
import RegisterPage from "@/pages/feature 1/RegisterPage";
import LoginPage from "@/pages/feature 1/LoginPage";
import VerifyEmailPage from "@/pages/feature 1/VerifyEmailPage";
import ProtectedRoute from "@/components/ProtectedRoute";
import ProfilePage from "@/pages/feature 1/ProfilePage";
import ProfileDetailPage from "@/pages/feature 1/ProfileDetailPage";
import AddressPage from "@/pages/feature 1/AddressPage";
import CreateAddressPage from "@/pages/feature 1/CreateAddressPage";
import ForgotPasswordPage from "@/pages/feature 1/ForgotPasswordPage";
import ConfirmResetPasswordPage from "@/pages/feature 1/ConfirmResetPasswordPage";

// Feature 3
import DashboardLayout from "@/layouts/DashboardLayout";
import WorkersPage from "@/pages/feature 3/WorkersPage";
import AttendancePage from "@/pages/feature 3/AttendancePage";
import DriversPage from "@/pages/feature 3/DriversPage";

// feature 2
import AdminRoute from "@/components/AdminRoute";
import AdminDashboardPage from "@/pages/feature 2/AdminDashboardPage";
import UsersPage from "@/pages/feature 2/UsersPage";
import PasswordPage from "@/pages/feature 1/PasswordPage";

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
        <Route path="/profile" element={<ProfilePage />}>
          <Route index element={<ProfileDetailPage />} />
          <Route path="address" element={<AddressPage />} />
          <Route path="address/create" element={<CreateAddressPage />} />
          <Route path="password" element={<PasswordPage />} />
        </Route>
      </Route>
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route
        path="/confirm-reset-password"
        element={<ConfirmResetPasswordPage />}
      />
      {/* Feature 3 - Dashboard */}
      <Route element={<DashboardLayout />}>
        <Route path="workers" element={<WorkersPage />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="drivers" element={<DriversPage />} />
      </Route>
      {/* Feature 2 - Admin Dashboard */}
      <Route element={<AdminRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="admin" element={<AdminDashboardPage />} />
          <Route path="users" element={<UsersPage />} />
        </Route>
      </Route>
      {/* 404 */}
      <Route path="*" element={<div>404 - Page Not Found</div>} />
    </Routes>
  );
}
