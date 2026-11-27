import {
  BarChart3,
  Database,
  TrendingUp,
  PackageCheck,
  History,
  Gauge,
  LineChart,
} from "lucide-react";

const INTELLIGENCE_CAPABILITIES = [
  { title: "Market Pricing", icon: BarChart3 },
  { title: "Supplier Intelligence", icon: Database },
  { title: "Demand Trends", icon: TrendingUp },
  { title: "Product Availability", icon: PackageCheck },
  { title: "Historical Transactions", icon: History },
  { title: "Supply Capacity", icon: Gauge },
  { title: "Market Insights", icon: LineChart },
];

const MARKET_REPORT_ROWS = [
  {
    commodity: "Organic Coconut Sugar (Mesh 16)",
    origin: "Central Java",
    reference: "USD 2,180 / MT (FOB)",
    availability: "180 MT / month",
    leadTime: "14–21 days",
  },
  {
    commodity: "Coconut Charcoal Briquettes",
    origin: "Central Java",
    reference: "USD 1,140 / MT (FOB)",
    availability: "250 MT / month",
    leadTime: "18–25 days",
  },
  {
    commodity: "Fermented Cocoa Beans",
    origin: "South Sulawesi",
    reference: "USD 4,820 / MT (FOB)",
    availability: "120 MT / month",
    leadTime: "14–21 days",
  },
  {
    commodity: "Arabica Gayo Green Beans (Grade 1)",
    origin: "Aceh, Sumatra",
    reference: "USD 5,450 / MT (FOB)",
    availability: "65 MT / month",
    leadTime: "12–18 days",
  },
];

export default function BusinessIntelligenceSection() {
  return (
    <section
      id="insights"
      className="py-20 lg:py-24 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative & 7 Capabilities */}
          <div className="lg:col-span-5">
            <div className="w-10 h-0.5 bg-[#0B1F3A] mb-4" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-800 mb-2">
              Supply Intelligence
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-3">
              Supply Intelligence for Better Decisions.
            </h2>
            <p className="text-base font-semibold text-slate-800 mb-4">
              “Data-driven procurement for modern businesses.”
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7">
              As procurement volume grows across Indonesian trade corridors, Supply Hub
              delivers structured market benchmarks, supplier capacity intelligence, and
              historical pricing insights for corporate sourcing teams.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {INTELLIGENCE_CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="flex items-center gap-2.5 rounded-md bg-slate-50 border border-slate-200 px-3.5 py-2.5"
                  >
                    <Icon className="w-4 h-4 text-blue-800 shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-[#0B1F3A]">
                      {cap.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Corporate Market Brief Table */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div className="bg-[#0B1F3A] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-blue-200 font-semibold">
                    Market &amp; Supply Briefing
                  </div>
                  <h3 className="font-heading text-base font-bold mt-0.5">
                    Indonesia Commodity Reference &amp; Supply Capacity
                  </h3>
                </div>
                <span className="text-xs font-medium bg-white/10 border border-white/15 px-3 py-1 rounded">
                  Indicative FOB Benchmarks
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        <th className="py-2.5 pr-4">Commodity</th>
                        <th className="py-2.5 px-3">Origin</th>
                        <th className="py-2.5 px-3">Reference Price</th>
                        <th className="py-2.5 px-3">Verified Capacity</th>
                        <th className="py-2.5 pl-3 text-right">Lead Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {MARKET_REPORT_ROWS.map((row) => (
                        <tr key={row.commodity} className="hover:bg-slate-50/70">
                          <td className="py-3.5 pr-4 font-semibold text-[#0B1F3A] whitespace-nowrap">
                            {row.commodity}
                          </td>
                          <td className="py-3.5 px-3 text-slate-600 whitespace-nowrap">
                            {row.origin}
                          </td>
                          <td className="py-3.5 px-3 font-semibold text-blue-900 whitespace-nowrap">
                            {row.reference}
                          </td>
                          <td className="py-3.5 px-3 text-slate-700 whitespace-nowrap">
                            {row.availability}
                          </td>
                          <td className="py-3.5 pl-3 text-slate-600 text-right whitespace-nowrap">
                            {row.leadTime}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    Compiled from verified supplier production capacities and export trade
                    benchmarks.
                  </span>
                  <span className="font-semibold text-[#0B1F3A]">
                    Updated Quarterly
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
