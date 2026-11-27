import Link from "next/link";
import {
  Ship,
  Warehouse,
  Truck,
  FileCheck2,
  Compass,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import LogisticsBookingDesk from "@/components/logistics/LogisticsBookingDesk";

const INTEGRATED_SERVICES = [
  {
    title: "International Ocean Shipping",
    desc: "Global ocean freight, Full Container Load (FCL), Less than Container Load (LCL), and liner container transportation across 140+ ports with Hansai Shipping Line.",
    metric: "1.8M+ TEU Network",
    icon: Ship,
  },
  {
    title: "Warehousing & Consolidation",
    desc: "Regional storage, export consolidation near Indonesian gateway ports, climate-controlled cold storage, and cross-docking.",
    metric: "Port-Adjacent 3PL",
    icon: Warehouse,
  },
  {
    title: "Multimodal Freight Forwarding",
    desc: "Coordinated inland trucking, port drayage, sea freight, and destination delivery from factory floor to buyer warehouse.",
    metric: "Factory-to-Port",
    icon: Truck,
  },
  {
    title: "Customs Clearance & Export Docs",
    desc: "Tariff classification, PEB export declarations, Certificate of Origin (COO), Phytosanitary coordination, and port release support.",
    metric: "Export Compliance",
    icon: FileCheck2,
  },
  {
    title: "Supply Chain Visibility",
    desc: "Centralized milestone coordination connecting Supply Hub procurement and QC verification directly to Hansai container tracking.",
    metric: "End-to-End Flow",
    icon: Compass,
  },
];

export default function LogisticsPage() {
  return (
    <div className="bg-white">
      {/* Corporate Logistics Header */}
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-22 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/10 border border-white/15 text-blue-100 text-xs font-semibold uppercase tracking-wider mb-5">
                <Ship className="w-4 h-4" />
                Integrated Logistics &amp; Maritime Partner
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight mb-5 leading-tight">
                Seamless Logistics Powered with Hansai Shipping Line.
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mb-8">
                Supply Hub Indonesia integrates verified supplier sourcing and quality
                control directly with{" "}
                <strong className="text-white">Hansai Shipping Line</strong>—providing
                ocean container freight, warehousing, multimodal forwarding, and customs
                clearance from Indonesia to 140+ global ports.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5">
                <a
                  href="#booking-desk"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-[#0B1F3A] px-6 py-3.5 rounded-md text-sm font-semibold transition-colors"
                >
                  Request Freight Quote
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="https://hansaishippingline.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/30 px-6 py-3.5 rounded-md text-sm font-semibold transition-colors"
                >
                  Visit Hansai Shipping Line
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Strategic Partner Summary Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#071426] border border-white/15 rounded-lg p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                      Strategic Shipping Partner
                    </div>
                    <h2 className="font-heading text-xl font-bold text-white mt-0.5">
                      HANSAI SHIPPING LINE
                    </h2>
                  </div>
                  <ShieldCheck className="w-6 h-6 text-blue-200 shrink-0" />
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                  &ldquo;Moving Your Business Beyond Borders&rdquo; — integrated ocean
                  freight, container shipping, warehousing, and intelligent supply-chain
                  execution.
                </p>

                <div className="grid grid-cols-2 gap-3 text-xs mb-5">
                  <div className="rounded bg-white/[0.05] border border-white/10 p-3">
                    <div className="text-slate-400">Port Coverage</div>
                    <div className="font-heading text-base font-bold text-white mt-0.5">
                      140+ Ports
                    </div>
                  </div>
                  <div className="rounded bg-white/[0.05] border border-white/10 p-3">
                    <div className="text-slate-400">Annual Capacity</div>
                    <div className="font-heading text-base font-bold text-white mt-0.5">
                      1.8M+ TEU
                    </div>
                  </div>
                </div>

                <div className="text-xs text-slate-300 flex items-center justify-between pt-3 border-t border-white/10">
                  <span>Supply Hub &rarr; QC &rarr; Hansai Freight</span>
                  <Link href="/#rfq" className="text-blue-200 font-semibold hover:underline">
                    Combine with Sourcing &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Integrated Logistics Capabilities */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="w-10 h-0.5 bg-[#0B1F3A] mb-4" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-800 mb-2">
              Integrated Capabilities
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-3">
              From Indonesian Factory to Destination Port
            </h2>
            <p className="text-base text-slate-600">
              Comprehensive logistics solutions engineered with Hansai Shipping Line and
              vetted 3PL partners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INTEGRATED_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="corp-card corp-card-hover rounded-lg p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-md bg-blue-50 border border-blue-100 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-blue-800" />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-500 bg-slate-50 border border-slate-200 px-2.5 py-0.5 rounded">
                        {service.metric}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#0B1F3A] mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Booking & Container Tracking Desk */}
      <section id="booking-desk" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LogisticsBookingDesk />
        </div>
      </section>
    </div>
  );
}
