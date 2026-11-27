import Link from "next/link";
import { ArrowRight, Globe2 } from "lucide-react";

const DESTINATIONS = [
  { region: "Asia", hubs: "Singapore, Tokyo, Shanghai, Seoul", x: 560, y: 122 },
  { region: "Middle East", hubs: "Dubai, Riyadh, Jeddah", x: 380, y: 148 },
  { region: "Europe", hubs: "Rotterdam, Hamburg, Antwerp", x: 325, y: 92 },
  { region: "North America", hubs: "Los Angeles, New York, Vancouver", x: 132, y: 112 },
  { region: "Australia", hubs: "Sydney, Melbourne, Brisbane", x: 590, y: 274 },
];

const ID_ORIGIN = { x: 536, y: 214 };

export default function GlobalTradeSection() {
  return (
    <section
      id="global-trade"
      className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <div className="w-10 h-0.5 bg-[#0B1F3A] mb-4" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-800 mb-2">
              Global Trade
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-4">
              From Indonesia to the World.
            </h2>
            <p className="font-heading text-lg font-semibold text-slate-800 mb-3">
              Indonesia has the supply. We help connect it to demand.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7">
              Supply Hub Indonesia connects domestic production hubs with international
              buyers across five global regions through verified suppliers and structured
              export coordination.
            </p>

            <div className="space-y-2.5 mb-8">
              {DESTINATIONS.map((dest) => (
                <div
                  key={dest.region}
                  className="flex items-center justify-between border border-slate-200 rounded-md px-4 py-2.5 bg-white"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#0B1F3A] shrink-0" />
                    <span className="text-sm font-semibold text-[#0B1F3A]">
                      {dest.region}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 text-right">{dest.hubs}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/#rfq"
                className="inline-flex items-center justify-center gap-2 bg-[#0B1F3A] hover:bg-[#132d52] text-white px-6 py-3.5 rounded-md text-sm font-semibold transition-colors"
              >
                <Globe2 className="w-4 h-4" />
                Explore Global Sourcing
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/logistics"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#0B1F3A] border border-slate-300 px-5 py-3.5 rounded-md text-sm font-semibold transition-colors"
              >
                Shipping &amp; Logistics
              </Link>
            </div>
          </div>

          {/* Right Minimal Corporate World Map */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 mb-4">
                <span className="text-xs font-bold text-[#0B1F3A]">
                  International Export Corridors
                </span>
                <span className="text-xs font-medium text-slate-500">
                  Origin: Indonesia &rarr; 10+ Destination Markets
                </span>
              </div>

              <div className="rounded-md bg-slate-50 border border-slate-200/80 p-3">
                <svg
                  viewBox="0 0 700 340"
                  className="w-full h-auto"
                  role="img"
                  aria-label="World map showing trade routes from Indonesia to Asia, Middle East, Europe, North America, and Australia"
                >
                  <g stroke="#E2E8F0" strokeWidth="0.75">
                    <line x1="0" y1="85" x2="700" y2="85" />
                    <line x1="0" y1="170" x2="700" y2="170" />
                    <line x1="0" y1="255" x2="700" y2="255" />
                    <line x1="175" y1="0" x2="175" y2="340" />
                    <line x1="350" y1="0" x2="350" y2="340" />
                    <line x1="525" y1="0" x2="525" y2="340" />
                  </g>

                  {/* Continents in muted slate */}
                  <g fill="#CBD5E1" stroke="#94A3B8" strokeWidth="0.8">
                    <path d="M55 62 L185 52 L212 104 L165 154 L112 158 L76 118 Z" />
                    <path d="M168 178 L224 182 L242 238 L202 302 L176 284 L166 226 Z" />
                    <path d="M294 58 L372 54 L388 98 L334 118 L296 104 Z" />
                    <path d="M296 132 L366 132 L392 186 L360 270 L322 262 L292 194 Z" />
                    <path d="M368 112 L422 108 L452 72 L592 68 L628 116 L584 166 L516 178 L450 164 L394 166 Z" />
                    <path
                      d="M498 202 L564 202 L582 218 L544 226 L498 218 Z"
                      fill="#0B1F3A"
                      stroke="#0B1F3A"
                      strokeWidth="1.25"
                    />
                    <path d="M540 248 L628 242 L646 286 L598 308 L544 292 Z" />
                  </g>

                  {/* Trade Routes from Indonesia */}
                  {DESTINATIONS.map((d) => {
                    const midX = (ID_ORIGIN.x + d.x) / 2;
                    const midY = Math.min(ID_ORIGIN.y, d.y) - 36;
                    return (
                      <g key={d.region}>
                        <path
                          d={`M ${ID_ORIGIN.x} ${ID_ORIGIN.y} Q ${midX} ${midY} ${d.x} ${d.y}`}
                          fill="none"
                          stroke="#1E40AF"
                          strokeWidth="1.6"
                          strokeDasharray="4 3"
                        />
                        <circle cx={d.x} cy={d.y} r="4.5" fill="#1E40AF" />
                        <rect
                          x={d.x - 42}
                          y={d.y - 25}
                          width="84"
                          height="16"
                          rx="3"
                          fill="#FFFFFF"
                          stroke="#CBD5E1"
                          strokeWidth="0.8"
                        />
                        <text
                          x={d.x}
                          y={d.y - 14}
                          textAnchor="middle"
                          className="fill-[#0B1F3A] text-[9px] font-semibold"
                        >
                          {d.region}
                        </text>
                      </g>
                    );
                  })}

                  <circle
                    cx={ID_ORIGIN.x}
                    cy={ID_ORIGIN.y}
                    r="11"
                    fill="#1E40AF"
                    fillOpacity="0.15"
                  />
                  <circle
                    cx={ID_ORIGIN.x}
                    cy={ID_ORIGIN.y}
                    r="5.5"
                    fill="#0B1F3A"
                    stroke="#FFFFFF"
                    strokeWidth="1.75"
                  />
                  <text
                    x={ID_ORIGIN.x}
                    y={ID_ORIGIN.y + 20}
                    textAnchor="middle"
                    className="fill-[#0B1F3A] text-[9.5px] font-bold tracking-wide"
                  >
                    INDONESIA
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
