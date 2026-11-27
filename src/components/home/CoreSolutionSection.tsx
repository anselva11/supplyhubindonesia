import {
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Handshake,
  ClipboardCheck,
  Truck,
  PackageCheck,
  RefreshCw,
} from "lucide-react";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Discover",
    desc: "Identify capable Indonesian producers across key regions.",
    icon: Search,
  },
  {
    step: "02",
    title: "Verify",
    desc: "Validate legal standing, production capacity, and compliance.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Source",
    desc: "Align technical specifications, MOQ, and production timelines.",
    icon: SlidersHorizontal,
  },
  {
    step: "04",
    title: "Negotiate",
    desc: "Structure competitive pricing, Incoterms, and contract terms.",
    icon: Handshake,
  },
  {
    step: "05",
    title: "QC",
    desc: "Coordinate product sampling, lab tests, and pre-shipment checks.",
    icon: ClipboardCheck,
  },
  {
    step: "06",
    title: "Logistics",
    desc: "Connect cargo consolidation, customs, and freight forwarding.",
    icon: Truck,
  },
  {
    step: "07",
    title: "Deliver",
    desc: "Manage fulfillment through port handover and arrival.",
    icon: PackageCheck,
  },
  {
    step: "08",
    title: "Repeat",
    desc: "Establish dependable, recurring B2B supply programs.",
    icon: RefreshCw,
  },
];

export default function CoreSolutionSection() {
  return (
    <section className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 lg:mb-14">
          <div className="w-10 h-0.5 bg-[#0B1F3A] mb-4" />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-800 mb-2">
            End-to-End Procurement Management
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-4">
            From Supplier Discovery to Delivered Supply.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Supply Hub Indonesia oversees the entire B2B sourcing lifecycle—so buyers
            and suppliers operate with clarity, accountability, and consistent execution.
          </p>
        </div>

        {/* Clean 8-Step Horizontal Workflow */}
        <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3.5">
          {WORKFLOW_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-[#0B1F3A]">
                      <Icon className="w-4 h-4 text-blue-800" />
                    </div>
                    <span className="text-xs font-semibold text-slate-400">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-heading text-sm font-bold text-[#0B1F3A] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
