import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    try {
      await api.post("/auth/forgot-password", { email });
      setSubmitted(true);
    } catch {
      toast.error("Unable to process your request. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="w-full max-w-md space-y-6 rounded-2xl border bg-white p-8 shadow-sm">
        <header className="space-y-2 text-center">
          <h1 className="text-3xl font-bold text-[#102B55]">Reset Password</h1>
          <p className="text-sm text-gray-500">
            Enter the email address associated with your account.
          </p>
        </header>

        {submitted ? (
          <div className="space-y-4 text-center">
            <p className="text-sm text-gray-600">
              If an eligible account exists, a password reset link will be sent
              to your email.
            </p>
            <Button asChild className="w-full bg-[#1557C0] hover:bg-[#1049A5]">
              <Link to="/login">Back to Login</Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="reset-email" className="text-sm font-medium">
                Email Address
              </label>
              <Input
                id="reset-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1557C0] hover:bg-[#1049A5]"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </Button>
          </form>
        )}

        <p className="text-center text-sm text-gray-500">
          Remember your password?{" "}
          <Link to="/login" className="font-medium text-[#1557C0]">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
