import {
  Search,
  FileSpreadsheet,
  ClipboardCheck,
  Truck,
  Globe,
  BarChart3,
} from "lucide-react";

const SERVICES = [
  {
    title: "Sourcing",
    description: "Find suitable suppliers based on your requirements.",
    icon: Search,
  },
  {
    title: "Procurement",
    description: "Support RFQ, negotiation, PO, and recurring supply.",
    icon: FileSpreadsheet,
  },
  {
    title: "Quality Control",
    description: "Coordinate inspections and product verification.",
    icon: ClipboardCheck,
  },
  {
    title: "Logistics",
    description: "Connect orders with logistics and warehouse partners.",
    icon: Truck,
  },
  {
    title: "Export Support",
    description: "Support documentation and international trade processes.",
    icon: Globe,
  },
  {
    title: "Supply Intelligence",
    description: "Provide data and insights for better procurement decisions.",
    icon: BarChart3,
  },
];

export default function ServicesSection() {
  return (
    <section
      id="about"
      className="py-20 lg:py-24 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <div className="w-10 h-0.5 bg-[#0B1F3A] mb-4" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-800 mb-2">
              About &amp; Services
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-3">
              More Than a Marketplace.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Supply Hub Indonesia operates as an integrated B2B procurement partner and
              trade infrastructure—combining supplier verification, sourcing execution,
              quality assurance, logistics coordination, and market intelligence.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="corp-card corp-card-hover rounded-lg p-6"
              >
                <div className="w-10 h-10 rounded-md bg-blue-50 border border-blue-100 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-blue-800" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[#0B1F3A] mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
