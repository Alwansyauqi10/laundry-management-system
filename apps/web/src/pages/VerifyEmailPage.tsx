import { Link, useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useVerifyEmail from "@/hooks/auth/useVerifyEmail";
import {
  verifyEmailSchema,
  type VerifyEmailSchema,
} from "@/Schema/verifyEmail";
import { ArrowLeft, ArrowRight, MailCheck } from "lucide-react";

export default function VerifyEmailPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const registeredEmail = location.state?.email || "";
  const { mutate, isPending } = useVerifyEmail();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VerifyEmailSchema>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: {
      email: registeredEmail,
    },
  });

  const handleVerify = (values: VerifyEmailSchema) => {
    mutate(
      {
        email: values.email,
        code: values.code,
        password: values.password,
      },
      {
        onSuccess: () => navigate("/login"),
      },
    );
  };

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
              One More Step
            </p>
            <h1 className="text-5xl font-extrabold leading-tight text-white">
              Your Laundry Journey,
              <span className="block text-blue-300">Starts Here.</span>
            </h1>
            <p className="mt-6 text-base leading-8 text-blue-100/80">
              Verify your email and secure your account to enjoy convenient
              laundry pickup, professional cleaning, and reliable delivery.
            </p>
          </div>

          <div className="relative z-10">
            <p className="text-sm text-blue-100/60">
              Laundry Made Easy. © {new Date().getFullYear()} Laundrix.
            </p>
          </div>
        </div>

        {/* Verification Form */}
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
              to="/register"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#1557C0]"
            >
              <ArrowLeft size={16} />
              Back to Register
            </Link>

            <div className="mb-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#1557C0]">
                <MailCheck size={30} />
              </div>

              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-[#1557C0]">
                Email Verification
              </p>

              <h2 className="text-3xl font-extrabold tracking-tight text-[#102B55] md:text-4xl">
                Verify your email
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Enter the 6-digit code sent to your email and create a password
                to activate your Laundrix account.
              </p>
            </div>

            <form onSubmit={handleSubmit(handleVerify)} className="space-y-5">
              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="font-semibold text-[#102B55]">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  {...register("email")}
                  className="h-12 rounded-xl border-slate-200 bg-slate-50 px-4 focus-visible:ring-[#1557C0]"
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>

              {/* Verification Code */}
              <div className="space-y-2">
                <Label htmlFor="code" className="font-semibold text-[#102B55]">
                  6-Digit Verification Code
                </Label>
                <Input
                  id="code"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Enter your 6-digit code"
                  autoComplete="one-time-code"
                  {...register("code")}
                  className="h-12 rounded-xl border-slate-200 bg-slate-50 px-4 text-center text-lg font-bold tracking-[0.3em] focus-visible:ring-[#1557C0]"
                />
                {errors.code && (
                  <p className="text-sm text-red-500">{errors.code.message}</p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className="font-semibold text-[#102B55]"
                >
                  Create Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Create your password"
                  autoComplete="new-password"
                  {...register("password")}
                  className="h-12 rounded-xl border-slate-200 bg-slate-50 px-4 focus-visible:ring-[#1557C0]"
                />
                {errors.password && (
                  <p className="text-sm text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <Label
                  htmlFor="confirmPassword"
                  className="font-semibold text-[#102B55]"
                >
                  Confirm Password
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  {...register("confirmPassword")}
                  className="h-12 rounded-xl border-slate-200 bg-slate-50 px-4 focus-visible:ring-[#1557C0]"
                />
                {errors.confirmPassword && (
                  <p className="text-sm text-red-500">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {/* Verify Button */}
              <Button
                type="submit"
                disabled={isPending}
                className="h-12 w-full rounded-xl bg-[#1557C0] text-base font-semibold text-white shadow-md transition hover:bg-[#1049A5]"
              >
                {isPending ? "Verifying..." : "Verify Email"}
                {!isPending && <ArrowRight size={18} className="ml-2" />}
              </Button>
            </form>

            {/* Login Link */}
            <p className="mt-8 text-center text-sm text-slate-500">
              Already verified?{" "}
              <Link
                to="/login"
                className="font-bold text-[#1557C0] hover:underline"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
