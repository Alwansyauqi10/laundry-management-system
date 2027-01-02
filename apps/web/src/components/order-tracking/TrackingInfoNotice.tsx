import { CheckCircle2 } from "lucide-react";

export default function TrackingInfoNotice() {
  return (
    <section className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
      <div className="flex gap-3">
        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1557C0]" />
        <p className="text-sm leading-relaxed text-[#102B55]">
          Your order information refreshes automatically every 10 seconds while
          this page is open.
        </p>
      </div>
    </section>
  );
}
