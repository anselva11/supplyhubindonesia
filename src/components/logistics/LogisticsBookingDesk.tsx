"use client";

import { useState } from "react";
import {
  Anchor,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Package,
  Search,
  Ship,
} from "lucide-react";

const ORIGIN_PORTS = [
  "Jakarta — Tanjung Priok (IDJKT)",
  "Surabaya — Tanjung Perak (IDSUB)",
  "Semarang — Tanjung Emas (IDSRG)",
  "Medan — Belawan (IDBLW)",
  "Makassar — Soekarno-Hatta Port (IDMAK)",
  "Bitung — North Sulawesi (IDBIT)",
];

const DESTINATION_CORRIDORS = [
  { region: "Asia", ports: "Singapore, Tokyo, Shanghai, Busan", transit: "4–14 days" },
  { region: "Middle East", ports: "Jebel Ali (Dubai), Jeddah, Dammam", transit: "14–21 days" },
  { region: "Europe", ports: "Rotterdam, Hamburg, Antwerp", transit: "24–32 days" },
  { region: "North America", ports: "Los Angeles, Long Beach, New York", transit: "22–34 days" },
  { region: "Australia", ports: "Sydney, Melbourne, Brisbane", transit: "9–16 days" },
];

const CONTAINER_MODES = [
  "20ft Standard Container (FCL)",
  "40ft Standard Container (FCL)",
  "40ft High Cube Container (FCL)",
  "40ft Reefer / Cold Chain",
  "Less than Container Load (LCL)",
  "Breakbulk / Project Cargo",
];

export default function LogisticsBookingDesk() {
  const [originPort, setOriginPort] = useState(ORIGIN_PORTS[0]);
  const [destinationRegion, setDestinationRegion] = useState("Europe");
  const [destinationPort, setDestinationPort] = useState("");
  const [containerMode, setContainerMode] = useState(CONTAINER_MODES[0]);
  const [incoterm, setIncoterm] = useState("CIF");
  const [commodity, setCommodity] = useState("");
  const [cargoVolume, setCargoVolume] = useState("");
  const [readyDate, setReadyDate] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const [trackingNumber, setTrackingNumber] = useState("");
  const [trackingNotice, setTrackingNotice] = useState<string | null>(null);

  const activeCorridor =
    DESTINATION_CORRIDORS.find((c) => c.region === destinationRegion) ??
    DESTINATION_CORRIDORS[0];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `HSL-SH-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  const handleTrackLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber.trim()) return;
    setTrackingNotice(
      `Container / Bill of Lading "${trackingNumber.trim()}" is ready to be checked on the Hansai Shipping Line tracking portal.`
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Shipment Tracking Bridge & Corridor Guide */}
      <div className="lg:col-span-5 space-y-6">
        {/* Live Tracking Bridge */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-2xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 mb-4">
            <div className="flex items-center gap-2">
              <Ship className="w-4 h-4 text-blue-800" />
              <h3 className="font-heading text-base font-bold text-[#0B1F3A]">
                Container &amp; B/L Tracking
              </h3>
            </div>
            <span className="text-[11px] font-semibold text-blue-800 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">
              Hansai Network
            </span>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed mb-4">
            Track ocean shipments coordinated through{" "}
            <strong className="text-[#0B1F3A]">Hansai Shipping Line</strong> across
            140+ international ports.
          </p>

          <form onSubmit={handleTrackLookup} className="flex gap-2">
            <div className="flex-1 flex items-center border border-slate-300 rounded-md px-3 py-2 bg-slate-50 focus-within:bg-white focus-within:border-[#0B1F3A]">
              <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
              <input
                type="text"
                value={trackingNumber}
                onChange={(e) => {
                  setTrackingNumber(e.target.value);
                  setTrackingNotice(null);
                }}
                placeholder="Container or B/L number..."
                className="w-full text-xs text-slate-900 placeholder-slate-400 bg-transparent outline-none"
              />
            </div>
            <button
              type="submit"
              className="bg-[#0B1F3A] hover:bg-[#132d52] text-white px-4 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-colors"
            >
              Check
            </button>
          </form>

          {trackingNotice && (
            <div className="mt-3 rounded-md border border-blue-100 bg-blue-50/70 p-3 text-xs text-slate-700 space-y-2">
              <p>{trackingNotice}</p>
              <a
                href="https://hansaishippingline.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-blue-800 hover:underline"
              >
                Open Hansai Shipping Line Tracker
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">Official Carrier Portal</span>
            <a
              href="https://hansaishippingline.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#0B1F3A] hover:text-blue-800"
            >
              hansaishippingline.vercel.app
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Transit Reference Table */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-2xs">
          <div className="flex items-center gap-2 mb-4">
            <Anchor className="w-4 h-4 text-blue-800" />
            <h3 className="font-heading text-base font-bold text-[#0B1F3A]">
              Indonesia Export Corridor Transit
            </h3>
          </div>
          <div className="divide-y divide-slate-100 text-xs">
            {DESTINATION_CORRIDORS.map((corridor) => (
              <div
                key={corridor.region}
                className="py-2.5 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="font-semibold text-[#0B1F3A]">{corridor.region}</div>
                  <div className="text-slate-500">{corridor.ports}</div>
                </div>
                <span className="font-semibold text-blue-900 whitespace-nowrap">
                  {corridor.transit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Integrated Freight & Customs Booking Request */}
      <div className="lg:col-span-7">
        <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-sm">
          <div className="border-b border-slate-200 pb-4 mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-800 mb-1">
              Integrated Freight Desk
            </p>
            <h3 className="font-heading text-2xl font-bold text-[#0B1F3A]">
              Request Logistics &amp; Shipping Quotation
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Coordinate domestic haulage, export customs clearance, and ocean freight
              with Supply Hub Indonesia and Hansai Shipping Line.
            </p>
          </div>

          {submittedRef ? (
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 sm:p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-800 mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-800 mb-2">
                Logistics Reference {submittedRef}
              </div>
              <h4 className="font-heading text-xl font-bold text-[#0B1F3A] mb-2">
                Freight Request Routed to Hansai Shipping Line Coordination Desk
              </h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
                Route: <strong className="text-slate-900">{originPort}</strong> &rarr;{" "}
                <strong className="text-slate-900">
                  {destinationPort || destinationRegion}
                </strong>{" "}
                ({containerMode}, {incoterm}). Indicative transit:{" "}
                <strong className="text-slate-900">{activeCorridor.transit}</strong>.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="inline-flex items-center justify-center bg-[#0B1F3A] hover:bg-[#132d52] text-white px-5 py-2.5 rounded-md text-xs font-semibold"
                >
                  Submit Another Shipment
                </button>
                <a
                  href="https://hansaishippingline.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 border border-slate-300 bg-white hover:bg-slate-50 text-[#0B1F3A] px-5 py-2.5 rounded-md text-xs font-semibold"
                >
                  Visit Hansai Shipping Line
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="log-origin"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Indonesian Port of Loading *
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                    <select
                      id="log-origin"
                      value={originPort}
                      onChange={(e) => setOriginPort(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-md pl-9 pr-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0B1F3A]"
                    >
                      {ORIGIN_PORTS.map((port) => (
                        <option key={port} value={port}>
                          {port}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="log-region"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Destination Market *
                  </label>
                  <select
                    id="log-region"
                    value={destinationRegion}
                    onChange={(e) => setDestinationRegion(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0B1F3A]"
                  >
                    {DESTINATION_CORRIDORS.map((c) => (
                      <option key={c.region} value={c.region}>
                        {c.region} ({c.transit})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="log-destPort"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Destination Port / City *
                  </label>
                  <input
                    id="log-destPort"
                    type="text"
                    required
                    value={destinationPort}
                    onChange={(e) => setDestinationPort(e.target.value)}
                    placeholder={`e.g., ${activeCorridor.ports.split(",")[0]}`}
                    className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-[#0B1F3A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="log-mode"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Container / Freight Mode *
                  </label>
                  <select
                    id="log-mode"
                    value={containerMode}
                    onChange={(e) => setContainerMode(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0B1F3A]"
                  >
                    {CONTAINER_MODES.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="log-incoterm"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Incoterms
                  </label>
                  <select
                    id="log-incoterm"
                    value={incoterm}
                    onChange={(e) => setIncoterm(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0B1F3A]"
                  >
                    <option value="FOB">FOB</option>
                    <option value="CIF">CIF</option>
                    <option value="CNF">CNF / CFR</option>
                    <option value="DDP">DDP</option>
                    <option value="EXW">EXW</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="log-volume"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Cargo Weight / Volume *
                  </label>
                  <input
                    id="log-volume"
                    type="text"
                    required
                    value={cargoVolume}
                    onChange={(e) => setCargoVolume(e.target.value)}
                    placeholder="e.g., 18 MT / 28 CBM"
                    className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-[#0B1F3A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="log-readyDate"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Cargo Ready Date
                  </label>
                  <input
                    id="log-readyDate"
                    type="date"
                    value={readyDate}
                    onChange={(e) => setReadyDate(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0B1F3A]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="log-commodity"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Commodity &amp; Handling Requirements *
                </label>
                <div className="relative">
                  <Package className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                  <input
                    id="log-commodity"
                    type="text"
                    required
                    value={commodity}
                    onChange={(e) => setCommodity(e.target.value)}
                    placeholder="e.g., Organic Coconut Sugar in 25kg bags, non-hazardous, requires Phytosanitary & COO"
                    className="w-full bg-white border border-slate-300 rounded-md pl-9 pr-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-[#0B1F3A]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#0B1F3A] hover:bg-[#132d52] text-white py-3.5 px-6 rounded-md text-sm font-semibold transition-colors"
              >
                Request Integrated Freight Quote
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
