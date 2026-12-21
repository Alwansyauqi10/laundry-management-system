import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

function Jumbotron() {
  return (
    <section className="relative min-h-[calc(100svh-68px)] w-full overflow-hidden bg-white md:min-h-[calc(100svh-108px)]">
      <div className="absolute inset-0 md:hidden">
        <img
          src="/laundry-png.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />

        {/* White Overlay for Readability */}
        <div className="absolute inset-0 bg-white/80" />
      </div>

      <div className="relative grid min-h-[inherit] w-full grid-cols-1 items-stretch md:grid-cols-2">
        {/* Left Content */}
        <div className="relative z-10 flex flex-col justify-center px-6 py-14 md:px-12 md:py-12 md:pl-20">
          <div className="mb-5 w-fit rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-[#1557C0] md:mb-6 md:text-sm">
            Your Trusted Online Laundry Partner
          </div>

          <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-[#102B55] md:text-6xl">
            Laundry Care, <span className="text-[#1557C0]">Made Easy.</span>
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-7 text-slate-600 md:mt-6 md:text-lg md:leading-8">
            Enjoy hassle-free laundry services from the comfort of your home. We
            pick up your clothes, clean them professionally, and deliver them
            right back to your doorstep.
          </p>

          {/* Buttons */}
          <div className="mt-7 flex flex-col gap-3 md:mt-8 md:flex-row md:gap-4">
            <Button
              asChild
              className="w-full rounded-full bg-[#1557C0] px-7 py-6 text-white hover:bg-[#1049A5] md:w-auto"
            >
              <Link to="/orders">
                Book Laundry Now
                <ArrowRight size={18} />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="w-full rounded-full border-slate-300 bg-white px-7 py-6 text-[#102B55] hover:bg-blue-50 md:w-auto"
            >
              <Link to="/services">Explore Services</Link>
            </Button>
          </div>
        </div>

        {/* Desktop Image */}
        <div className="relative hidden min-h-full w-full md:block">
          <img
            src="/laundry-png.jpg"
            alt="Freshly folded towels ready for professional laundry care"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Soft Blending Effect */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white via-white/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}

export default Jumbotron;
