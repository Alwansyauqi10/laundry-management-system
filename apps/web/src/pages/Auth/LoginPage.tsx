import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useLogin from "@/hooks/auth/useLogin";
import { loginSchema, type LoginSchema } from "@/Schema/login";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { CurrentUser } from "@/hooks/auth/useCurrentUser";
import api from "@/lib/axios";
import { useGoogleLogin } from "@react-oauth/google";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const { register, handleSubmit, formState } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const { mutate, isPending } = useLogin();
  const navigate = useNavigate();

  async function handleLoginSuccess() {
    try {
      const response = await api.get<{ user: CurrentUser }>("/auth/me");
      const role = response.data.user.role;

      switch (role) {
        case "SUPER_ADMIN":
        case "OUTLET_ADMIN":
          navigate("/admin");
          break;
        case "WORKER":
          navigate("/workers");
          break;
        case "DRIVER":
          navigate("/drivers");
          break;
        case "CUSTOMER":
        default:
          navigate("/");
          break;
      }
    } catch {
      navigate("/");
    }
  }

  const handleLogin = (values: LoginSchema) =>
    mutate(values, { onSuccess: handleLoginSuccess });

  const handleGoogleSuccess = async (tokenResponse: {
    access_token: string;
  }) => {
    try {
      await api.post("/auth/google", {
        accessToken: tokenResponse.access_token,
      });
      await handleLoginSuccess();
      toast.success("Google login successful!");
    } catch {
      toast.error("Google login failed. Please try again.");
    }
  };

  const googleLogin = useGoogleLogin({
    onSuccess: handleGoogleSuccess,
    onError: () => toast.error("Google authentication failed."),
  });

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F0F6FF] px-4 py-8 md:p-8">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl md:min-h-[650px] md:grid-cols-2">
        {/* Desktop Welcome Panel */}
        <div className="relative hidden overflow-hidden bg-[#102B55] md:flex md:flex-col md:justify-between md:p-12">
          <img
            src="/laundry-png.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#102B55]/95 via-[#102B55]/80 to-[#1557C0]/70" />

          <div className="relative z-10">
            <Link to="/">
              <img
                src="/laundrix.png"
                alt="Laundrix"
                className="h-16 w-auto object-contain"
              />
            </Link>
          </div>

          <div className="relative z-10 max-w-md">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">
              Welcome to Laundrix
            </p>
            <h1 className="text-5xl font-extrabold leading-tight text-white">
              Laundry Care,
              <span className="block text-blue-300">Made Easy.</span>
            </h1>
            <p className="mt-6 text-base leading-8 text-blue-100/80">
              Your laundry deserves the best care. Enjoy convenient pickup,
              professional cleaning, and reliable delivery right to your door.
            </p>
          </div>

          <div className="relative z-10">
            <p className="text-sm text-blue-100/60">
              Laundry Made Easy. © {new Date().getFullYear()} Laundrix.
            </p>
          </div>
        </div>

        {/* Login Form */}
        <div className="flex flex-col justify-center px-6 py-10 md:px-12 md:py-14">
          {/* Mobile Logo */}
          <div className="mb-8 flex justify-center md:hidden">
            <Link to="/">
              <img
                src="/laundrix.png"
                alt="Laundrix"
                className="h-14 w-auto object-contain"
              />
            </Link>
          </div>

          <div className="mx-auto w-full max-w-md">
            <Link
              to="/"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#1557C0]"
            >
              <ArrowLeft size={16} />
              Back to Home
            </Link>

            <div className="mb-8">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-[#1557C0]">
                Welcome Back
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#102B55] md:text-4xl">
                Log in to your account
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Enter your details below to access your Laundrix account.
              </p>
            </div>

            <form onSubmit={handleSubmit(handleLogin)} className="space-y-5">
              {/* Email */}
              <div className="space-y-2">
                <Label
                  htmlFor="login-email"
                  className="font-semibold text-[#102B55]"
                >
                  Email Address
                </Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  {...register("email")}
                  className="h-12 rounded-xl border-slate-200 bg-slate-50 px-4 focus-visible:ring-[#1557C0]"
                />
                {formState.errors.email && (
                  <p className="text-sm text-red-500">
                    {formState.errors.email.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label
                  htmlFor="login-password"
                  className="font-semibold text-[#102B55]"
                >
                  Password
                </Label>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  {...register("password")}
                  className="h-12 rounded-xl border-slate-200 bg-slate-50 px-4 focus-visible:ring-[#1557C0]"
                />
                {formState.errors.password && (
                  <p className="text-sm text-red-500">
                    {formState.errors.password.message}
                  </p>
                )}
              </div>

              {/* Forgot Password */}
              <div className="flex justify-end">
                <Link
                  to="/forgot-password"
                  className="text-sm font-semibold text-[#1557C0] hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* Login Button */}
              <Button
                type="submit"
                disabled={isPending}
                className="h-12 w-full rounded-xl bg-[#1557C0] text-base font-semibold text-white shadow-md transition hover:bg-[#1049A5]"
              >
                {isPending ? "Logging in..." : "Log In"}
                {!isPending && <ArrowRight size={18} className="ml-2" />}
              </Button>

              {/* Divider */}
              <div className="relative py-2">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-white px-4 text-xs font-medium uppercase tracking-wider text-slate-400">
                    Or continue with
                  </span>
                </div>
              </div>

              {/* Google Login */}
              <Button
                type="button"
                variant="outline"
                onClick={() => googleLogin()}
                className="h-12 w-full rounded-xl border-slate-200 bg-white font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <img
                  src="https://www.google.com/favicon.ico"
                  alt="Google"
                  className="mr-2 h-5 w-5"
                />
                Continue with Google
              </Button>
            </form>

            {/* Register Link */}
            <p className="mt-8 text-center text-sm text-slate-500">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-bold text-[#1557C0] hover:underline"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
