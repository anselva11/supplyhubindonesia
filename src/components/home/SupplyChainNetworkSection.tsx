import Link from "next/link";
import {
  Building2,
  Layers,
  ClipboardCheck,
  Warehouse,
  Truck,
  Globe2,
  ArrowRight,
  ArrowDown,
  Ship,
  ExternalLink,
} from "lucide-react";

const CHAIN_NODES = [
  { label: "Supplier", sub: "Verified Origin", icon: Building2, highlight: false },
  { label: "Supply Hub", sub: "Coordination", icon: Layers, highlight: true },
  { label: "QC / Inspection", sub: "Quality Assurance", icon: ClipboardCheck, highlight: false },
  { label: "Warehouse / 3PL", sub: "Consolidation", icon: Warehouse, highlight: false },
  { label: "Logistics", sub: "Hansai Shipping Line", icon: Truck, highlight: false },
  { label: "Buyer", sub: "Domestic & Global", icon: Globe2, highlight: false },
];

const PARTNER_NETWORK = [
  {
    name: "Warehouse Partners",
    desc: "Regional storage, grading, and export consolidation facilities.",
  },
  {
    name: "Logistics Partners",
    desc: "Inland haulage, port drayage, and temperature-controlled transport.",
  },
  {
    name: "QC Partners",
    desc: "Independent laboratory testing and pre-shipment inspection surveyors.",
  },
  {
    name: "Freight Forwarders",
    desc: "Ocean FCL/LCL, air freight, and customs clearance with Hansai Shipping Line.",
  },
  {
    name: "Trade Partners",
    desc: "Export compliance, documentation, and trade settlement partners.",
  },
];

export default function SupplyChainNetworkSection() {
  return (
    <section
      id="solutions"
      className="py-20 lg:py-24 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="w-10 h-0.5 bg-[#0B1F3A] mb-4" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-800 mb-2">
              Supply Chain Network
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-3">
              A Connected Supply Network.
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-800">
              “An asset-light network powered by trusted partners.”
            </p>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            Supply Hub coordinates vetted inspection agencies, 3PL warehouses, and
            maritime freight partners across Indonesia without owning physical fleet or
            warehouse assets.
          </p>
        </div>

        {/* Chain Visualization */}
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 sm:p-8 mb-6">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
            {CHAIN_NODES.map((node, index) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.label}
                  className="flex flex-col lg:flex-row items-center gap-3 flex-1"
                >
                  <div
                    className={`w-full rounded-md p-4 border flex lg:flex-col items-center lg:text-center gap-3 lg:gap-2.5 ${
                      node.highlight
                        ? "bg-[#0B1F3A] border-[#0B1F3A] text-white"
                        : "bg-white border-slate-200 text-[#0B1F3A]"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded flex items-center justify-center shrink-0 ${
                        node.highlight
                          ? "bg-white/10 text-white"
                          : "bg-blue-50 border border-blue-100 text-blue-800"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="text-left lg:text-center">
                      <div className="font-heading text-xs sm:text-sm font-bold">
                        {node.label}
                      </div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          node.highlight ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        {node.sub}
                      </div>
                    </div>
                  </div>

                  {index < CHAIN_NODES.length - 1 && (
                    <div className="text-slate-400 shrink-0 flex items-center justify-center">
                      <ArrowRight className="w-4 h-4 hidden lg:block" />
                      <ArrowDown className="w-4 h-4 lg:hidden" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Integrated Maritime & Freight Partner Banner: Hansai Shipping Line */}
        <div className="rounded-lg border border-slate-200 bg-[#0B1F3A] text-white p-6 sm:p-7 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-11 h-11 rounded-md bg-white/10 border border-white/15 flex items-center justify-center shrink-0 mt-0.5">
              <Ship className="w-5 h-5 text-blue-200" />
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-200 mb-1">
                Integrated Maritime &amp; Logistics Partner
              </div>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-white">
                Hansai Shipping Line — Global Ocean Freight &amp; Customs Execution
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                Seamless FCL/LCL container shipping, warehousing, multimodal freight
                forwarding, and customs clearance connecting Indonesian export ports to
                140+ international destinations.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Link
              href="/logistics"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-[#0B1F3A] px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors"
            >
              Integrated Logistics Desk
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://hansaishippingline.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 bg-transparent hover:bg-white/10 text-white border border-white/25 px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors"
            >
              Hansai Shipping Line
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* 5 Partner Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PARTNER_NETWORK.map((partner) => (
            <div
              key={partner.name}
              className="bg-white border border-slate-200 rounded-lg p-5"
            >
              <div className="w-6 h-0.5 bg-blue-800 mb-3" />
              <h3 className="font-heading text-sm font-bold text-[#0B1F3A] mb-1.5">
                {partner.name}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">{partner.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
