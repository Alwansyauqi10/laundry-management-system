import { Link, useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import useRegister from "@/hooks/auth/useRegister";
import { registerSchema, type RegisterSchema } from "@/Schema/register";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function RegisterPage() {
  const navigate = useNavigate();

  const { register, handleSubmit, formState } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  const { mutate, isPending } = useRegister();

  const handleRegister = (values: RegisterSchema) => {
    mutate(values, {
      onSuccess: () =>
        navigate("/verify-email", {
          state: { email: values.email },
        }),
    });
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
              Join the Laundrix Family
            </p>
            <h1 className="text-5xl font-extrabold leading-tight text-white">
              A Fresh Start,
              <span className="block text-blue-300">Made Easy.</span>
            </h1>
            <p className="mt-6 text-base leading-8 text-blue-100/80">
              Create your account and enjoy convenient laundry pickup,
              professional cleaning, and reliable delivery right to your door.
            </p>
          </div>

          <div className="relative z-10">
            <p className="text-sm text-blue-100/60">
              Laundry Made Easy. © {new Date().getFullYear()} Laundrix.
            </p>
          </div>
        </div>

        {/* Registration Form */}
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
                Get Started
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#102B55] md:text-4xl">
                Create your account
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Join Laundrix and let us take care of your laundry needs.
              </p>
            </div>

            <form onSubmit={handleSubmit(handleRegister)} className="space-y-5">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="font-semibold text-[#102B55]">
                  Full Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  {...register("name")}
                  className="h-12 rounded-xl border-slate-200 bg-slate-50 px-4 focus-visible:ring-[#1557C0]"
                />
                {formState.errors.name && (
                  <p className="text-sm text-red-500">
                    {formState.errors.name.message}
                  </p>
                )}
              </div>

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
                {formState.errors.email && (
                  <p className="text-sm text-red-500">
                    {formState.errors.email.message}
                  </p>
                )}
              </div>

              {/* Register Button */}
              <Button
                type="submit"
                disabled={isPending}
                className="h-12 w-full rounded-xl bg-[#1557C0] text-base font-semibold text-white shadow-md transition hover:bg-[#1049A5]"
              >
                {isPending ? "Registering..." : "Create Account"}
                {!isPending && <ArrowRight size={18} className="ml-2" />}
              </Button>
            </form>

            {/* Login Link */}
            <p className="mt-8 text-center text-sm text-slate-500">
              Already have an account?{" "}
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
