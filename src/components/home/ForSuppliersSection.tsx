import Link from "next/link";
import {
  Users,
  Building2,
  Package,
  FileText,
  Briefcase,
  Globe,
  Compass,
  Repeat,
  ArrowRight,
} from "lucide-react";

const SUPPLIER_FEATURES = [
  {
    title: "Buyer Matching",
    desc: "Direct introductions to qualified domestic and international B2B buyers.",
    icon: Users,
  },
  {
    title: "Supplier Profile",
    desc: "Present verified company credentials, facility scale, and capacity.",
    icon: Building2,
  },
  {
    title: "Product Catalog",
    desc: "Showcase standardized specifications, MOQ tiers, and lead times.",
    icon: Package,
  },
  {
    title: "RFQ Opportunities",
    desc: "Receive commercial quotation requests matched to your production.",
    icon: FileText,
  },
  {
    title: "Sales Support",
    desc: "Structured commercial assistance from inquiry through order closing.",
    icon: Briefcase,
  },
  {
    title: "Export Support",
    desc: "Guidance on trade documentation, inspection, and shipping readiness.",
    icon: Globe,
  },
  {
    title: "Market Access",
    desc: "Expand into regional and global markets across Asia, Europe, and beyond.",
    icon: Compass,
  },
  {
    title: "Recurring Orders",
    desc: "Build long-term supply agreements with dependable enterprise buyers.",
    icon: Repeat,
  },
];

export default function ForSuppliersSection() {
  return (
    <section
      id="for-suppliers"
      className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <div className="w-10 h-0.5 bg-[#0B1F3A] mb-4" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-800 mb-2">
              For Suppliers
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-4">
              Turn Your Supply into New Business Opportunities.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
              Supply Hub helps Indonesian suppliers reach qualified B2B buyers and expand
              their market access.
            </p>

            <div className="bg-white border border-slate-200 rounded-lg p-6 mb-8">
              <h3 className="font-heading text-sm font-bold text-[#0B1F3A] mb-2">
                Built for Indonesian Producers, Processors &amp; Exporters
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Whether serving domestic industrial demand or international export
                corridors, Supply Hub positions your enterprise with credible corporate
                documentation and commercial support.
              </p>
            </div>

            <Link
              href="/register-supplier"
              className="inline-flex items-center justify-center gap-2 bg-[#0B1F3A] hover:bg-[#132d52] text-white px-7 py-3.5 rounded-md text-sm font-semibold transition-colors w-full sm:w-auto"
            >
              Join Supply Hub
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right 8-Feature Corporate Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SUPPLIER_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200 rounded-lg p-5"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded bg-blue-50 border border-blue-100 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-blue-800" />
                    </div>
                    <h3 className="font-heading text-sm font-bold text-[#0B1F3A]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
