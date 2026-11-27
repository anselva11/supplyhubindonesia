"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  MapPin,
  ShieldCheck,
  Globe,
  SlidersHorizontal,
  ArrowRight,
  X,
  LayoutGrid,
  Table as TableIcon,
  Eye,
} from "lucide-react";
import {
  SUPPLIERS_DATA,
  SEARCH_SUGGESTIONS,
  type SupplierRecord,
} from "@/data/supplyhub";

interface SupplierDiscoverySectionProps {
  compactHeader?: boolean;
}

export default function SupplierDiscoverySection({
  compactHeader = false,
}: SupplierDiscoverySectionProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("All");
  const [moqFilter, setMoqFilter] = useState("All");
  const [capacityFilter, setCapacityFilter] = useState("All");
  const [certification, setCertification] = useState("All");
  const [verificationLevel, setVerificationLevel] = useState("All");
  const [exportReadyOnly, setExportReadyOnly] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [inspectedSupplier, setInspectedSupplier] = useState<SupplierRecord | null>(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(SUPPLIERS_DATA.map((s) => s.category)))],
    []
  );
  const locations = useMemo(
    () => ["All", ...Array.from(new Set(SUPPLIERS_DATA.map((s) => s.region)))],
    []
  );
  const certifications = useMemo(
    () => [
      "All",
      ...Array.from(new Set(SUPPLIERS_DATA.flatMap((s) => s.certifications))).sort(),
    ],
    []
  );

  const filteredSuppliers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SUPPLIERS_DATA.filter((supplier) => {
      if (q) {
        const hay = [
          supplier.name,
          supplier.location,
          supplier.category,
          ...supplier.mainProducts,
          ...supplier.certifications,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (category !== "All" && supplier.category !== category) return false;
      if (location !== "All" && supplier.region !== location) return false;
      if (moqFilter !== "All" && supplier.moqTier !== moqFilter) return false;
      if (capacityFilter !== "All" && supplier.capacityTier !== capacityFilter) return false;
      if (
        certification !== "All" &&
        !supplier.certifications.includes(certification)
      ) {
        return false;
      }
      if (
        verificationLevel !== "All" &&
        supplier.verificationLevel !== verificationLevel
      ) {
        return false;
      }
      if (exportReadyOnly && !supplier.exportReady) return false;
      return true;
    });
  }, [
    query,
    category,
    location,
    moqFilter,
    capacityFilter,
    certification,
    verificationLevel,
    exportReadyOnly,
  ]);

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    setLocation("All");
    setMoqFilter("All");
    setCapacityFilter("All");
    setCertification("All");
    setVerificationLevel("All");
    setExportReadyOnly(false);
  };

  const hasActiveFilters =
    query !== "" ||
    category !== "All" ||
    location !== "All" ||
    moqFilter !== "All" ||
    capacityFilter !== "All" ||
    certification !== "All" ||
    verificationLevel !== "All" ||
    exportReadyOnly;

  const handleRequestQuote = (supplier: SupplierRecord) => {
    setInspectedSupplier(null);
    window.dispatchEvent(
      new CustomEvent("supplyhub:prefill-rfq", {
        detail: {
          productName: supplier.mainProducts[0],
          supplierName: supplier.name,
          certifications: supplier.certifications.slice(0, 2).join(", "),
        },
      })
    );
    const rfqEl = document.getElementById("rfq");
    if (rfqEl) {
      rfqEl.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push("/#rfq");
    }
  };

  return (
    <section id="suppliers" className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!compactHeader && (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="w-10 h-0.5 bg-[#0B1F3A] mb-4" />
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-800 mb-2">
                Supplier Directory
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-3">
                Verified Indonesian Suppliers
              </h2>
              <p className="text-base text-slate-600">
                Search and filter vetted suppliers by product category, regional origin,
                MOQ, production capacity, certification, and export readiness.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start lg:self-auto">
              <div className="text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-md px-3.5 py-2">
                Showing <strong className="text-[#0B1F3A]">{filteredSuppliers.length}</strong> of{" "}
                {SUPPLIERS_DATA.length} featured suppliers
              </div>

              <div className="hidden lg:inline-flex items-center rounded-md border border-slate-200 bg-white p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Card view"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
                    viewMode === "grid"
                      ? "bg-[#0B1F3A] text-white"
                      : "text-slate-600 hover:text-[#0B1F3A]"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  Cards
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("table")}
                  aria-label="Table view"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
                    viewMode === "table"
                      ? "bg-[#0B1F3A] text-white"
                      : "text-slate-600 hover:text-[#0B1F3A]"
                  }`}
                >
                  <TableIcon className="w-3.5 h-3.5" />
                  Table
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Search & Filters Panel */}
        <div className="rounded-lg border border-slate-200 bg-white p-4 sm:p-6 mb-8 shadow-2xs">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 flex items-center bg-slate-50 border border-slate-300 focus-within:bg-white focus-within:border-[#0B1F3A] rounded-md px-4 py-3 transition-colors">
              <Search className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="What are you looking for?"
                aria-label="What are you looking for?"
                className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="text-slate-400 hover:text-slate-600 ml-2"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowMobileFilters((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center gap-2 bg-white border border-slate-300 text-[#0B1F3A] px-4 py-3 rounded-md text-sm font-semibold"
            >
              <SlidersHorizontal className="w-4 h-4" />
              {showMobileFilters ? "Hide Filters" : "Filters"}
            </button>
          </div>

          {/* Search Suggestions */}
          <div className="mt-3 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <span className="text-xs font-medium text-slate-500 shrink-0">
              Common inquiries:
            </span>
            {SEARCH_SUGGESTIONS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className={`text-xs px-3 py-1 rounded border transition-colors whitespace-nowrap shrink-0 ${
                  query.toLowerCase() === term.toLowerCase()
                    ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:text-[#0B1F3A]"
                }`}
              >
                {term}
              </button>
            ))}
          </div>

          {/* 7 Filters */}
          <div
            className={`${
              showMobileFilters ? "grid" : "hidden md:grid"
            } grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3 mt-4 pt-4 border-t border-slate-200`}
          >
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-md px-2.5 py-2 text-xs font-medium text-slate-800 outline-none focus:border-[#0B1F3A]"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Location
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-md px-2.5 py-2 text-xs font-medium text-slate-800 outline-none focus:border-[#0B1F3A]"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                MOQ
              </label>
              <select
                value={moqFilter}
                onChange={(e) => setMoqFilter(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-md px-2.5 py-2 text-xs font-medium text-slate-800 outline-none focus:border-[#0B1F3A]"
              >
                <option value="All">All MOQ</option>
                <option value="Under 500 kg">Under 500 kg</option>
                <option value="500 kg – 5 MT">500 kg – 5 MT</option>
                <option value="5 MT+">5 MT+</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Capacity
              </label>
              <select
                value={capacityFilter}
                onChange={(e) => setCapacityFilter(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-md px-2.5 py-2 text-xs font-medium text-slate-800 outline-none focus:border-[#0B1F3A]"
              >
                <option value="All">All Capacity</option>
                <option value="Mid-Scale">Mid-Scale</option>
                <option value="Industrial">Industrial</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Certification
              </label>
              <select
                value={certification}
                onChange={(e) => setCertification(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-md px-2.5 py-2 text-xs font-medium text-slate-800 outline-none focus:border-[#0B1F3A]"
              >
                {certifications.map((cert) => (
                  <option key={cert} value={cert}>
                    {cert}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Verification Level
              </label>
              <select
                value={verificationLevel}
                onChange={(e) => setVerificationLevel(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-md px-2.5 py-2 text-xs font-medium text-slate-800 outline-none focus:border-[#0B1F3A]"
              >
                <option value="All">All Levels</option>
                <option value="Basic Verified">Basic Verified</option>
                <option value="Business Verified">Business Verified</option>
                <option value="Quality Verified">Quality Verified</option>
                <option value="Export Ready">Export Ready</option>
              </select>
            </div>

            <div className="flex flex-col justify-end">
              <label className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-300 rounded-md px-3 py-2 cursor-pointer hover:border-[#0B1F3A]">
                <span className="text-xs font-semibold text-[#0B1F3A]">Export Ready</span>
                <input
                  type="checkbox"
                  checked={exportReadyOnly}
                  onChange={(e) => setExportReadyOnly(e.target.checked)}
                  className="rounded border-slate-300 text-blue-800 focus:ring-blue-800"
                />
              </label>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-blue-800 hover:underline"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        {/* Supplier Results */}
        {filteredSuppliers.length === 0 ? (
          <div className="rounded-lg border border-slate-200 bg-white p-10 text-center">
            <p className="font-heading text-lg font-bold text-[#0B1F3A] mb-2">
              No matching verified suppliers in current view
            </p>
            <p className="text-sm text-slate-600 mb-5 max-w-md mx-auto">
              Submit your requirement via the RFQ form and our sourcing team will match
              you with suitable suppliers across our 500+ supplier network.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 bg-[#0B1F3A] text-white px-5 py-2.5 rounded-md text-xs font-semibold"
            >
              Clear Filters
            </button>
          </div>
        ) : viewMode === "table" ? (
          <div className="hidden lg:block corp-card rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3.5 px-4">Supplier &amp; Location</th>
                    <th className="py-3.5 px-4">Main Products</th>
                    <th className="py-3.5 px-4">Capacity</th>
                    <th className="py-3.5 px-4">MOQ</th>
                    <th className="py-3.5 px-4">Verification</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {filteredSuppliers.map((supplier) => (
                    <tr
                      key={supplier.id}
                      className="hover:bg-slate-50/70 transition-colors"
                    >
                      <td className="py-4 px-4 align-top">
                        <div className="text-[11px] font-medium text-slate-500">
                          {supplier.category}
                        </div>
                        <button
                          type="button"
                          onClick={() => setInspectedSupplier(supplier)}
                          className="font-heading text-sm font-bold text-[#0B1F3A] hover:text-blue-800 text-left mt-0.5"
                        >
                          {supplier.name}
                        </button>
                        <div className="flex items-center gap-1 text-slate-500 mt-1">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          {supplier.location}
                        </div>
                      </td>
                      <td className="py-4 px-4 align-top max-w-xs">
                        <div className="flex flex-wrap gap-1.5">
                          {supplier.mainProducts.map((p) => (
                            <span
                              key={p}
                              className="bg-slate-50 border border-slate-200 px-2 py-0.5 rounded text-xs text-slate-700"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 px-4 align-top font-semibold text-[#0B1F3A] whitespace-nowrap">
                        {supplier.capacity}
                      </td>
                      <td className="py-4 px-4 align-top font-semibold text-[#0B1F3A] whitespace-nowrap">
                        {supplier.moq}
                      </td>
                      <td className="py-4 px-4 align-top">
                        <div className="flex flex-col items-start gap-1">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 border border-blue-100 text-[#0B1F3A] text-[11px] font-semibold whitespace-nowrap">
                            <ShieldCheck className="w-3.5 h-3.5 text-blue-800" />
                            {supplier.verificationLevel} ✓
                          </span>
                          {supplier.exportReady && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#0B1F3A] text-white text-[11px] font-medium whitespace-nowrap">
                              <Globe className="w-3 h-3" />
                              Export Ready
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4 align-top text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setInspectedSupplier(supplier)}
                            className="inline-flex items-center gap-1 border border-slate-300 hover:border-slate-400 text-slate-700 px-2.5 py-1.5 rounded-md text-xs font-medium"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Details
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRequestQuote(supplier)}
                            className="inline-flex items-center gap-1 bg-[#0B1F3A] hover:bg-[#132d52] text-white px-3.5 py-1.5 rounded-md text-xs font-semibold"
                          >
                            Request Quote
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredSuppliers.map((supplier) => (
              <article
                key={supplier.id}
                className="corp-card corp-card-hover rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  {/* Verification & Export Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-50 border border-blue-100 text-[#0B1F3A] text-xs font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-800" />
                      {supplier.verificationLevel} ✓
                    </span>

                    {supplier.exportReady && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#0B1F3A] text-white text-xs font-medium">
                        <Globe className="w-3 h-3" />
                        Export Ready
                      </span>
                    )}
                  </div>

                  {/* Supplier Name & Location */}
                  <div className="mb-4">
                    <div className="text-xs font-medium text-slate-500">
                      {supplier.category}
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#0B1F3A] mt-0.5">
                      {supplier.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-slate-600 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{supplier.location}</span>
                    </div>
                  </div>

                  {/* Main Products */}
                  <div className="mb-4">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Main Products
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {supplier.mainProducts.map((prod) => (
                        <span
                          key={prod}
                          className="text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded"
                        >
                          {prod}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Capacity & MOQ */}
                  <div className="grid grid-cols-2 gap-3 p-3 rounded-md bg-slate-50 border border-slate-200/70 mb-4">
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-slate-500">
                        Capacity
                      </div>
                      <div className="text-xs font-bold text-[#0B1F3A] mt-0.5">
                        {supplier.capacity}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-slate-500">
                        MOQ
                      </div>
                      <div className="text-xs font-bold text-[#0B1F3A] mt-0.5">
                        {supplier.moq}
                      </div>
                    </div>
                  </div>

                  {/* Certifications */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {supplier.certifications.map((cert) => (
                      <span
                        key={cert}
                        className="text-[11px] font-medium text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setInspectedSupplier(supplier)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0B1F3A]"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRequestQuote(supplier)}
                    className="inline-flex items-center gap-1.5 bg-[#0B1F3A] hover:bg-[#132d52] text-white px-4 py-2 rounded-md text-xs font-semibold transition-colors"
                  >
                    Request Quote
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Supplier Profile Modal */}
      {inspectedSupplier && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={inspectedSupplier.name}
          className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-slate-200 rounded-lg max-w-xl w-full p-6 sm:p-7 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 mb-5">
              <div>
                <div className="text-xs font-medium text-slate-500">
                  {inspectedSupplier.category} &bull; {inspectedSupplier.id}
                </div>
                <h3 className="font-heading text-xl font-bold text-[#0B1F3A] mt-0.5">
                  {inspectedSupplier.name}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-slate-600 mt-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {inspectedSupplier.location}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInspectedSupplier(null)}
                aria-label="Close supplier profile"
                className="p-1.5 rounded border border-slate-200 text-slate-500 hover:text-[#0B1F3A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-blue-50 border border-blue-100 text-[#0B1F3A] text-xs font-semibold">
                <ShieldCheck className="w-4 h-4 text-blue-800" />
                SUPPLY HUB VERIFIED ✓ ({inspectedSupplier.verificationLevel})
              </span>
              {inspectedSupplier.exportReady && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded bg-[#0B1F3A] text-white text-xs font-medium">
                  <Globe className="w-3.5 h-3.5" />
                  Export Ready
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3 p-4 rounded-md bg-slate-50 border border-slate-200 mb-5">
              <div>
                <div className="text-[11px] uppercase text-slate-500">Capacity</div>
                <div className="text-xs sm:text-sm font-bold text-[#0B1F3A] mt-0.5">
                  {inspectedSupplier.capacity}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase text-slate-500">MOQ</div>
                <div className="text-xs sm:text-sm font-bold text-[#0B1F3A] mt-0.5">
                  {inspectedSupplier.moq}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase text-slate-500">Lead Time</div>
                <div className="text-xs sm:text-sm font-bold text-[#0B1F3A] mt-0.5">
                  {inspectedSupplier.leadTime}
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Main Products
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {inspectedSupplier.mainProducts.map((p) => (
                    <span
                      key={p}
                      className="text-xs font-medium bg-slate-50 border border-slate-200 px-2.5 py-1 rounded text-slate-800"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Certifications
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {inspectedSupplier.certifications.map((c) => (
                    <span
                      key={c}
                      className="text-xs bg-white border border-slate-200 px-2.5 py-1 rounded text-slate-700"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  Markets Served
                </div>
                <div className="text-sm text-slate-700">
                  {inspectedSupplier.marketsServed.join(" • ")}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setInspectedSupplier(null)}
                className="px-4 py-2 rounded-md border border-slate-300 text-xs font-semibold text-slate-700"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => handleRequestQuote(inspectedSupplier)}
                className="inline-flex items-center gap-1.5 bg-[#0B1F3A] hover:bg-[#132d52] text-white px-5 py-2 rounded-md text-xs font-semibold"
              >
                Request Quote
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
