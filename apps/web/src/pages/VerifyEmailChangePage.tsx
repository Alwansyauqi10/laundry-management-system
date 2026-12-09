import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useVerifyChangeEmail from "@/hooks/auth/useVerifyChangeEmail";

function VerificationHeader() {
  return (
    <div className="space-y-3 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-[#1557C0]">
        <MailCheck size={32} />
      </div>
      <h1 className="text-2xl font-bold text-[#102B55]">
        Verify Your New Email
      </h1>
      <p className="text-sm text-gray-500">
        Enter the six-digit verification code sent to your new email address.
      </p>
    </div>
  );
}

export default function VerifyChangeEmailPage() {
  const [code, setCode] = useState("");
  const verifyEmail = useVerifyChangeEmail();
  const navigate = useNavigate();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d{6}$/.test(code)) return;
    verifyEmail.mutate(code);
  }

  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-gray-50 px-6 py-12">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-8 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm"
      >
        <VerificationHeader />

        <div className="space-y-2">
          <Label htmlFor="code">Verification Code</Label>
          <Input
            id="code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            required
            value={code}
            onChange={(event) =>
              setCode(event.target.value.replace(/\D/g, "").slice(0, 6))
            }
            placeholder="Enter 6-digit code"
            className="h-14 text-center text-xl tracking-[0.5em]"
          />
        </div>

        <Button
          type="submit"
          disabled={code.length !== 6 || verifyEmail.isPending}
          className="h-12 w-full bg-[#1557C0] text-white hover:bg-[#1049A5]"
        >
          {verifyEmail.isPending ? "Verifying..." : "Change Email"}
        </Button>

        <Button
          type="button"
          variant="ghost"
          className="w-full"
          onClick={() => navigate("/profile/email")}
        >
          Back to Email Settings
        </Button>
      </form>
    </main>
  );
}
