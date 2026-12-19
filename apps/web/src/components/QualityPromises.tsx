import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import {
  ShieldCheck,
  Sparkles,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";

function QualityPromise() {
  const promises = [
    {
      icon: ShieldCheck,
      title: "Careful Handling",
      description:
        "Your laundry is handled with attention throughout every step of the process.",
    },
    {
      icon: Sparkles,
      title: "Consistent Quality",
      description:
        "We aim to return your clothes clean, fresh, and neatly prepared.",
    },
    {
      icon: HeartHandshake,
      title: "Reliable Service",
      description:
        "We prioritize a smooth and convenient experience from pickup to delivery.",
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-[#F0F6FF] md:min-h-[600px]">
      {/* Mobile Background Image */}
      <div className="absolute inset-0 md:hidden">
        <img
          src="/quality.png"
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#F0F6FF]/90" />
      </div>

      <div className="relative grid min-h-[inherit] w-full grid-cols-1 items-center md:grid-cols-2">
        {/* Desktop Image */}
        <div className="hidden items-center justify-center px-6 py-12 md:flex md:px-8">
          <div className="h-[440px] w-full max-w-[560px] overflow-hidden rounded-3xl shadow-lg">
            <img
              src="/quality.png"
              alt="Freshly cleaned and neatly folded laundry"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-6 py-14 md:px-12 md:py-20 md:pr-20">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#1557C0] md:mb-5 md:text-sm">
            Our Quality Promise
          </p>

          <h2 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-[#102B55] md:text-5xl">
            Every Fabric Deserves
            <span className="block text-[#1557C0]">the Right Care.</span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-slate-600 md:mt-6 md:text-lg md:leading-8">
            Laundry care should be more than just cleaning. We focus on
            delivering a reliable and convenient experience while treating every
            order with attention.
          </p>

          {/* Quality Commitments */}
          <div className="mt-7 space-y-6 md:mt-9 md:space-y-7">
            {promises.map((promise) => {
              const Icon = promise.icon;

              return (
                <div
                  key={promise.title}
                  className="flex items-start gap-3 md:gap-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1557C0] shadow-sm md:h-12 md:w-12">
                    <Icon size={21} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#102B55] md:text-base">
                      {promise.title}
                    </h3>

                    <p className="mt-1 max-w-md text-xs leading-6 text-slate-600 md:text-sm">
                      {promise.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Button */}
          <div className="mt-8 md:mt-9">
            <Button
              asChild
              className="w-full rounded-full bg-[#1557C0] px-7 py-6 text-white hover:bg-[#1049A5] md:w-fit"
            >
              <Link to="/services">
                Explore Our Services
                <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default QualityPromise;
