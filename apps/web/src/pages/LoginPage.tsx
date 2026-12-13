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
    <form onSubmit={handleSubmit(handleLogin)}>
      <div className="w-100 mx-auto mt-20 border border-gray-200 rounded-xl p-8 space-y-4 shadow-sm">
        <h1 className="text-2xl font-semibold">Welcome back to Laundrix</h1>
        <Label htmlFor="login-email">Email</Label>
        <Input id="login-email" type="email" {...register("email")} />
        {formState.errors.email && (
          <p className="text-red-500 text-sm">
            {formState.errors.email.message}
          </p>
        )}
        <Label htmlFor="login-password">Password</Label>
        <Input id="login-password" type="password" {...register("password")} />
        {formState.errors.password && (
          <p className="text-red-500 text-sm">
            {formState.errors.password.message}
          </p>
        )}
        <div className="flex justify-end">
          <Link
            to="/forgot-password"
            className="text-sm font-medium text-[#1557C0] hover:underline"
          >
            Forgot Password?
          </Link>
        </div>
        <Button type="submit" disabled={isPending} className="w-full">
          {isPending ? "Logging in..." : "Log in"}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={() => googleLogin()}
        >
          <img
            src="https://www.google.com/favicon.ico"
            alt="Google"
            className="w-5 h-5 mr-2"
          />
          Continue with Google
        </Button>
        <p className="text-sm text-center">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-600">
            Register
          </Link>
        </p>
      </div>
    </form>
  );
}
