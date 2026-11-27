import Link from "next/link";
import {
  ShieldCheck,
  Scale,
  ClipboardCheck,
  Truck,
  FileSpreadsheet,
  ArrowRight,
} from "lucide-react";

const BUYER_FEATURES = [
  {
    title: "Verified Suppliers",
    description:
      "Access suppliers that have gone through business and capability verification.",
    icon: ShieldCheck,
  },
  {
    title: "Competitive Sourcing",
    description:
      "Compare suppliers, prices, MOQ, capacity, and lead times.",
    icon: Scale,
  },
  {
    title: "Quality Control",
    description:
      "Coordinate product specifications, samples, inspections, and quality requirements.",
    icon: ClipboardCheck,
  },
  {
    title: "Logistics Support",
    description:
      "Connect sourcing with domestic and international logistics partners.",
    icon: Truck,
  },
  {
    title: "Procurement Support",
    description:
      "Manage RFQ, quotation, purchase orders, and recurring supply requirements.",
    icon: FileSpreadsheet,
  },
];

export default function ForBuyersSection() {
  return (
    <section id="for-buyers" className="py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <div className="w-10 h-0.5 bg-[#0B1F3A] mb-4" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-800 mb-2">
              For Buyers
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-4">
              Source with Confidence.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Find reliable Indonesian suppliers without managing the entire sourcing
              process yourself.
            </p>
          </div>

          <Link
            href="/#rfq"
            className="inline-flex items-center justify-center gap-2 bg-[#0B1F3A] hover:bg-[#132d52] text-white px-6 py-3.5 rounded-md text-sm font-semibold transition-colors shrink-0 w-full sm:w-auto"
          >
            Start Sourcing
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BUYER_FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`corp-card corp-card-hover rounded-lg p-7 ${
                  idx === 0 ? "lg:col-span-2 bg-slate-50/70" : ""
                }`}
              >
                <div className="w-10 h-10 rounded-md bg-blue-50 border border-blue-100 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-blue-800" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[#0B1F3A] mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
