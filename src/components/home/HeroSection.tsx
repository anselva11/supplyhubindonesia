import Link from "next/link";
import { ArrowRight, Building2, Globe2, ShieldCheck } from "lucide-react";

const ORIGIN_HUBS = [
  { name: "Sumatra", focus: "Coffee, Spices, Palm Products", x: 108, y: 134 },
  { name: "Java", focus: "Coconut Sugar, Charcoal, Packaging", x: 192, y: 206 },
  { name: "Kalimantan", focus: "Biomass, Industrial Raw Materials", x: 232, y: 144 },
  { name: "Sulawesi", focus: "Cocoa Beans, VCO, Seafood", x: 300, y: 156 },
];

const TRADE_DESTINATIONS = [
  { label: "Europe", x: 76, y: 54 },
  { label: "Middle East", x: 162, y: 70 },
  { label: "Asia", x: 334, y: 56 },
  { label: "North America", x: 406, y: 78 },
  { label: "Australia", x: 376, y: 252 },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Corporate Statement */}
          <div className="lg:col-span-6">
            <div className="w-12 h-0.5 bg-[#0B1F3A] mb-6" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-800 mb-4">
              Supply Hub Indonesia
            </p>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[52px] font-bold text-[#0B1F3A] tracking-tight leading-[1.1] mb-6">
              Connecting Indonesia’s Supply to Global Demand.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
              Supply Hub Indonesia connects businesses with verified Indonesian suppliers
              through sourcing, procurement, quality control, and supply-chain solutions.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
              <Link
                href="/#suppliers"
                className="inline-flex items-center justify-center gap-2 bg-[#0B1F3A] hover:bg-[#132d52] text-white px-7 py-3.5 rounded-md text-sm font-semibold transition-colors"
              >
                Find a Supplier
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/become-supplier"
                className="inline-flex items-center justify-center bg-white hover:bg-slate-50 text-[#0B1F3A] border border-slate-300 px-7 py-3.5 rounded-md text-sm font-semibold transition-colors"
              >
                Become a Supplier
              </Link>
            </div>

            {/* Clean Corporate Positioning Strip: Supplier -> Supply Hub -> Buyer */}
            <div className="border-t border-slate-200 pt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                Integrated Trade &amp; Procurement Model
              </p>
              <div className="grid grid-cols-3 gap-3 items-center">
                <div className="flex items-center gap-2.5 bg-white border border-slate-200 rounded-md px-3 py-2.5">
                  <Building2 className="w-4 h-4 text-slate-600 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-[#0B1F3A]">Supplier</div>
                    <div className="text-[11px] text-slate-500 hidden sm:block">
                      Indonesian Origin
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <div className="w-full flex items-center justify-center gap-2 bg-[#0B1F3A] text-white rounded-md px-3 py-2.5">
                    <ShieldCheck className="w-4 h-4 text-blue-200 shrink-0" />
                    <span className="text-xs font-semibold whitespace-nowrap">
                      Supply Hub
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 bg-white border border-slate-200 rounded-md px-3 py-2.5">
                  <Globe2 className="w-4 h-4 text-blue-800 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-[#0B1F3A]">Buyer</div>
                    <div className="text-[11px] text-slate-500 hidden sm:block">
                      Domestic &amp; Global
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Corporate Map & Supply Network Visual */}
          <div className="lg:col-span-6">
            <div className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <div>
                  <h2 className="font-heading text-sm font-bold text-[#0B1F3A]">
                    Indonesia National &amp; Export Supply Network
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Verified regional producers connected to domestic and international buyers
                  </p>
                </div>
                <span className="text-xs font-semibold text-blue-800 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded">
                  500+ Suppliers
                </span>
              </div>

              {/* Clean Light-Editorial Corporate SVG Map */}
              <div className="rounded-md bg-slate-50 border border-slate-200/80 p-3 sm:p-4">
                <svg
                  viewBox="0 0 470 278"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Indonesia supply hubs connected through Supply Hub Indonesia to global buyer regions"
                >
                  {/* Subtle coordinate lines */}
                  <g stroke="#E2E8F0" strokeWidth="0.75">
                    <line x1="0" y1="70" x2="470" y2="70" />
                    <line x1="0" y1="140" x2="470" y2="140" />
                    <line x1="0" y1="210" x2="470" y2="210" />
                    <line x1="118" y1="0" x2="118" y2="278" />
                    <line x1="235" y1="0" x2="235" y2="278" />
                    <line x1="352" y1="0" x2="352" y2="278" />
                  </g>

                  {/* Indonesia Archipelago in dignified corporate navy */}
                  <g fill="#CBD5E1" stroke="#94A3B8" strokeWidth="0.9">
                    <path d="M84 114 L106 110 L132 146 L154 182 L141 193 L116 164 L91 133 Z" />
                    <path d="M158 199 L196 198 L232 206 L246 214 L208 218 L164 211 Z" />
                    <path d="M254 214 L276 213 L298 217 L270 220 Z" />
                    <path d="M196 122 L236 112 L262 128 L256 166 L220 171 L194 152 Z" />
                    <path d="M286 126 L318 126 L312 148 L326 168 L302 178 L288 158 Z" />
                    <path d="M358 148 L398 140 L424 162 L416 186 L378 178 L360 162 Z" />
                  </g>

                  {/* Origin Hubs to Supply Hub */}
                  {ORIGIN_HUBS.map((hub) => (
                    <g key={hub.name}>
                      <path
                        d={`M ${hub.x} ${hub.y} Q ${(hub.x + 190) / 2} ${
                          Math.min(hub.y, 184) - 18
                        } 190 186`}
                        fill="none"
                        stroke="#1E40AF"
                        strokeWidth="1.35"
                        strokeDasharray="3 3"
                      />
                      <circle cx={hub.x} cy={hub.y} r="4" fill="#0B1F3A" />
                      <text
                        x={hub.x}
                        y={hub.y + 13}
                        textAnchor="middle"
                        className="fill-slate-700 text-[8.5px] font-semibold"
                      >
                        {hub.name}
                      </text>
                    </g>
                  ))}

                  {/* Supply Hub to Global Destinations */}
                  {TRADE_DESTINATIONS.map((dest) => (
                    <g key={dest.label}>
                      <path
                        d={`M 190 186 Q ${(190 + dest.x) / 2} ${
                          Math.min(186, dest.y) - 14
                        } ${dest.x} ${dest.y}`}
                        fill="none"
                        stroke="#2563EB"
                        strokeWidth="1.5"
                      />
                      <circle cx={dest.x} cy={dest.y} r="4" fill="#1E40AF" />
                      <text
                        x={dest.x}
                        y={dest.y - 9}
                        textAnchor="middle"
                        className="fill-[#0B1F3A] text-[9px] font-semibold"
                      >
                        {dest.label}
                      </text>
                    </g>
                  ))}

                  {/* Central Supply Hub Node */}
                  <g>
                    <circle cx="190" cy="186" r="11" fill="#1E40AF" fillOpacity="0.16" />
                    <circle
                      cx="190"
                      cy="186"
                      r="6"
                      fill="#0B1F3A"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="146"
                      y="230"
                      width="96"
                      height="20"
                      rx="3"
                      fill="#0B1F3A"
                    />
                    <text
                      x="194"
                      y="243"
                      textAnchor="middle"
                      className="fill-white text-[8.5px] font-semibold tracking-wider"
                    >
                      SUPPLY HUB
                    </text>
                  </g>
                </svg>
              </div>

              {/* Clean Regional Coverage Summary */}
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {ORIGIN_HUBS.map((hub) => (
                  <div
                    key={hub.name}
                    className="rounded border border-slate-200 bg-slate-50/70 p-2.5"
                  >
                    <div className="text-xs font-bold text-[#0B1F3A]">{hub.name}</div>
                    <div className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                      {hub.focus}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
