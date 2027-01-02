import { Link, useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import useVerifyEmail from "@/hooks/auth/useVerifyEmail";
import {
  verifyEmailSchema,
  type VerifyEmailSchema,
} from "@/Schema/verifyEmail";
import VerifyEmailWelcomePanel from "@/components/Email/VerifyEmailWelcomePanel";
import VerifyEmailFormHeader from "@/components/Email/VerifyEmailFormHeader";
import VerifyEmailFields from "@/components/Email/VerifyEmailField";
import VerifyEmailSubmitButton from "@/components/Email/VerifyEmailSubmitButton";

function useVerificationForm() {
  const location = useLocation();
  return useForm<VerifyEmailSchema>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: { email: location.state?.email || "" },
  });
}

export default function VerifyEmailPage() {
  const navigate = useNavigate();
  const { mutate, isPending } = useVerifyEmail();
  const form = useVerificationForm();

  const handleVerify = (values: VerifyEmailSchema) =>
    mutate(values, { onSuccess: () => navigate("/login") });

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F0F6FF] px-4 py-8 md:p-8">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl md:min-h-[650px] md:grid-cols-2">
        <VerifyEmailWelcomePanel />
        <section className="flex flex-col justify-center px-6 py-10 md:px-12 md:py-14">
          <div className="mx-auto w-full max-w-md">
            <VerifyEmailFormHeader />
            <form
              onSubmit={form.handleSubmit(handleVerify)}
              className="space-y-5"
            >
              <VerifyEmailFields
                register={form.register}
                errors={form.formState.errors}
              />
              <VerifyEmailSubmitButton isPending={isPending} />
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
