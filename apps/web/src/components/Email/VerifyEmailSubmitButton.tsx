import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function VerifyEmailSubmitButton({
  isPending,
}: {
  isPending: boolean;
}) {
  return (
    <>
      <Button
        type="submit"
        disabled={isPending}
        className="h-12 w-full rounded-xl bg-[#1557C0] text-base font-semibold text-white shadow-md transition hover:bg-[#1049A5]"
      >
        {isPending ? "Verifying..." : "Verify Email"}
        {!isPending && <ArrowRight size={18} className="ml-2" />}
      </Button>
      <p className="mt-8 text-center text-sm text-slate-500">
        Already verified?{" "}
        <Link to="/login" className="font-bold text-[#1557C0] hover:underline">
          Log in
        </Link>
      </p>
    </>
  );
}
