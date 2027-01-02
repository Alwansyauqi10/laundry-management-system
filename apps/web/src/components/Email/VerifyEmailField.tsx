import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { VerifyEmailSchema } from "@/Schema/verifyEmail";

interface VerifyEmailFieldsProps {
  register: UseFormRegister<VerifyEmailSchema>;
  errors: FieldErrors<VerifyEmailSchema>;
}

function EmailField({ register, errors }: VerifyEmailFieldsProps) {
  return (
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
  );
}

function CodeField({ register, errors }: VerifyEmailFieldsProps) {
  return (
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
  );
}

function PasswordField({ register, errors }: VerifyEmailFieldsProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="password" className="font-semibold text-[#102B55]">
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
        <p className="text-sm text-red-500">{errors.password.message}</p>
      )}
    </div>
  );
}

function ConfirmPasswordField({ register, errors }: VerifyEmailFieldsProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="confirmPassword" className="font-semibold text-[#102B55]">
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
        <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
      )}
    </div>
  );
}

export default function VerifyEmailFields(props: VerifyEmailFieldsProps) {
  return (
    <div className="space-y-5">
      <EmailField {...props} />
      <CodeField {...props} />
      <PasswordField {...props} />
      <ConfirmPasswordField {...props} />
    </div>
  );
}
