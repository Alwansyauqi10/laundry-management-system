import { Link } from "react-router-dom";

function WelcomeLogo() {
  return (
    <Link to="/">
      <img
        src="/laundrix.png"
        alt="Laundrix"
        className="h-16 w-auto object-contain"
      />
    </Link>
  );
}

function WelcomeMessage() {
  return (
    <div className="relative z-10 max-w-md">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">
        One More Step
      </p>
      <h1 className="text-5xl font-extrabold leading-tight text-white">
        Your Laundry Journey,
        <span className="block text-blue-300">Starts Here.</span>
      </h1>
      <p className="mt-6 text-base leading-8 text-blue-100/80">
        Verify your email and secure your account to enjoy convenient laundry
        pickup, professional cleaning, and reliable delivery.
      </p>
    </div>
  );
}

function WelcomeFooter() {
  return (
    <p className="relative z-10 text-sm text-blue-100/60">
      Laundry Made Easy. © {new Date().getFullYear()} Laundrix.
    </p>
  );
}

export default function VerifyEmailWelcomePanel() {
  return (
    <section className="relative hidden overflow-hidden bg-[#102B55] md:flex md:flex-col md:justify-between md:p-12">
      <img
        src="/laundry-png.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#102B55]/95 via-[#102B55]/80 to-[#1557C0]/70" />
      <WelcomeLogo />
      <WelcomeMessage />
      <WelcomeFooter />
    </section>
  );
}
