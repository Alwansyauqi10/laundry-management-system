import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { MapPin, Scale, Receipt, ArrowRight } from "lucide-react";

function AffordablePricing() {
  const pricingFeatures = [
    {
      icon: MapPin,
      title: "Outlet-Based Pricing",
      description:
        "Pricing is determined by your selected Laundrix outlet, helping you find the applicable local rates.",
    },
    {
      icon: Scale,
      title: "Clear Per-Kilogram Rates",
      description:
        "Know the applicable laundry rate per kilogram before proceeding with your order.",
    },
    {
      icon: Receipt,
      title: "Transparent Order Costs",
      description:
        "Review your laundry charges based on the weight and services recorded for your order.",
    },
  ];

  return (
    <section className="w-full bg-white px-6 py-20 sm:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#1557C0]">
            Simple & Transparent Pricing
          </p>

          <h2 className="text-4xl font-extrabold leading-tight text-[#102B55] sm:text-5xl">
            Quality Laundry,
            <span className="block text-[#1557C0]">
              Prices That Make Sense.
            </span>
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            Enjoy convenient laundry services with clear pricing. Your
            applicable rate depends on the Laundrix outlet you choose.
          </p>
        </div>

        {/* Pricing Feature Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {pricingFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-blue-100 bg-[#F8FAFF] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-[#1557C0]">
                  <Icon size={27} />
                </div>

                <h3 className="text-xl font-bold text-[#102B55]">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Pricing Call to Action */}
        <div className="mt-12 rounded-3xl bg-gradient-to-r from-[#1557C0] to-[#3278D8] px-8 py-10 text-center sm:px-12">
          <h3 className="text-2xl font-bold text-white sm:text-3xl">
            Ready to Get Started?
          </h3>

          <p className="mx-auto mt-3 max-w-xl leading-7 text-blue-100">
            Choose your pickup address and discover the applicable laundry
            pricing for your selected outlet.
          </p>

          <Button
            asChild
            className="mt-7 rounded-full bg-white px-7 py-6 font-semibold text-[#1557C0] hover:bg-blue-50"
          >
            <Link to="/orders">
              Check Pricing & Book Now
              <ArrowRight size={18} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default AffordablePricing;
