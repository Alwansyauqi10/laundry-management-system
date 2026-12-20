import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { UseFormRegisterReturn } from "react-hook-form";
import { LockKeyhole, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useChangePassword from "@/hooks/auth/useChangePassword";
import {
  changePasswordSchema,
  type ChangePasswordSchema,
} from "@/Schema/change-password";

type PasswordFieldProps = {
  id: string;
  label: string;
  placeholder: string;
  registration: UseFormRegisterReturn;
  error?: string;
  visible: boolean;
  onToggle: () => void;
  autoComplete: string;
};

function PasswordField({
  id,
  label,
  placeholder,
  registration,
  error,
  visible,
  onToggle,
  autoComplete,
}: PasswordFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
        <Input
          id={id}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          {...registration}
          className="h-14 bg-gray-50 pl-14 pr-14"
        />
        <button
          type="button"
          onClick={onToggle}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#1557C0]"
        >
          {visible ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}

function PasswordHeader() {
  return (
    <header className="flex items-center gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-[#1557C0]">
        <LockKeyhole size={26} />
      </div>
      <div>
        <h1 className="text-3xl font-bold text-[#102B55]">Password</h1>
        <p className="mt-1 text-gray-500">
          Change your password to keep your account secure
        </p>
      </div>
    </header>
  );
}

export default function PasswordPage() {
  const changePassword = useChangePassword();
  const [visible, setVisible] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const form = useForm<ChangePasswordSchema>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const submitPassword = (values: ChangePasswordSchema) => {
    changePassword.mutate(values, {
      onSuccess: () => form.reset(),
    });
  };

  return (
    <div className="space-y-8">
      <PasswordHeader />

      <form
        onSubmit={form.handleSubmit(submitPassword)}
        className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm"
      >
        <div className="space-y-7">
          <PasswordField
            id="currentPassword"
            label="Current Password"
            placeholder="Enter your current password"
            registration={form.register("currentPassword")}
            error={form.formState.errors.currentPassword?.message}
            visible={visible.current}
            onToggle={() =>
              setVisible((prev) => ({ ...prev, current: !prev.current }))
            }
            autoComplete="current-password"
          />

          <PasswordField
            id="newPassword"
            label="New Password"
            placeholder="Enter your new password"
            registration={form.register("newPassword")}
            error={form.formState.errors.newPassword?.message}
            visible={visible.new}
            onToggle={() => setVisible((prev) => ({ ...prev, new: !prev.new }))}
            autoComplete="new-password"
          />

          <PasswordField
            id="confirmPassword"
            label="Confirm New Password"
            placeholder="Confirm your new password"
            registration={form.register("confirmPassword")}
            error={form.formState.errors.confirmPassword?.message}
            visible={visible.confirm}
            onToggle={() =>
              setVisible((prev) => ({ ...prev, confirm: !prev.confirm }))
            }
            autoComplete="new-password"
          />
          <div className="flex justify-center border-t border-gray-100 pt-6 md:justify-start">
            <Button
              type="submit"
              disabled={changePassword.isPending}
              className="h-14 bg-[#1557C0] px-8 text-base font-semibold text-white hover:bg-[#1049A5]"
            >
              {changePassword.isPending
                ? "Changing Password..."
                : "Change Password"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
