import { Link } from "react-router-dom";
import { ArrowLeft, MailCheck } from "lucide-react";

function MobileLogo() {
  return (
    <div className="mb-8 flex justify-center md:hidden">
      <Link to="/">
        <img
          src="/laundrix.png"
          alt="Laundrix"
          className="h-14 w-auto object-contain"
        />
      </Link>
    </div>
  );
}

function VerificationIntro() {
  return (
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
        Enter the 6-digit code sent to your email and create a password to
        activate your Laundrix account.
      </p>
    </div>
  );
}

export default function VerifyEmailFormHeader() {
  return (
    <>
      <MobileLogo />
      <Link
        to="/register"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#1557C0]"
      >
        <ArrowLeft size={16} /> Back to Register
      </Link>
      <VerificationIntro />
    </>
  );
}
