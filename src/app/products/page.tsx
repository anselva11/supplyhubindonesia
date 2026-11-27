"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, ShieldCheck, ArrowRight, MapPin } from "lucide-react";
import { PRODUCT_CATEGORIES, SUPPLIERS_DATA } from "@/data/supplyhub";

const CATALOG_PRODUCTS = [
  {
    name: "Organic Coconut Sugar (Mesh 16 / 18)",
    category: "Agriculture",
    origin: "Purwokerto, Central Java",
    moq: "1 MT",
    capacity: "180 MT / month",
    certs: ["USDA Organic", "EU Organic", "Halal"],
    exportReady: true,
  },
  {
    name: "Coconut Shell Charcoal Briquettes (Cube / Hex)",
    category: "Industrial",
    origin: "Semarang, Central Java",
    moq: "18 MT (1x20ft FCL)",
    capacity: "250 MT / month",
    certs: ["ISO 9001", "SGS Lab Tested", "MSDS"],
    exportReady: true,
  },
  {
    name: "Fermented Sulawesi Cocoa Beans",
    category: "Agriculture",
    origin: "Makassar, South Sulawesi",
    moq: "2 MT",
    capacity: "120 MT / month",
    certs: ["ISO 22000", "Halal", "Rainforest"],
    exportReady: true,
  },
  {
    name: "Cold-Pressed Virgin Coconut Oil (VCO)",
    category: "Food & Beverage",
    origin: "Bitung, North Sulawesi",
    moq: "500 kg",
    capacity: "95 MT / month",
    certs: ["ISO 22000", "BPOM", "Organic"],
    exportReady: true,
  },
  {
    name: "Specialty Gayo Arabica Green Beans",
    category: "Agriculture",
    origin: "Takengon, Aceh",
    moq: "300 kg",
    capacity: "65 MT / month",
    certs: ["Fair Trade", "Organic", "SCA Graded"],
    exportReady: true,
  },
  {
    name: "Indonesian Spices (Cloves, Nutmeg, Cassia)",
    category: "Agriculture",
    origin: "Surabaya, East Java",
    moq: "500 kg",
    capacity: "80 MT / month",
    certs: ["ISO 22000", "ASTA Clean", "Phytosanitary"],
    exportReady: true,
  },
  {
    name: "Frozen Vannamei Shrimp & Tuna Loin",
    category: "Seafood",
    origin: "Banyuwangi, East Java",
    moq: "5 MT",
    capacity: "140 MT / month",
    certs: ["HACCP", "BRCGS", "EU Approval"],
    exportReady: true,
  },
  {
    name: "Corrugated Export Cartons & Kraft Packaging",
    category: "Manufacturing",
    origin: "Bekasi, West Java",
    moq: "2,000 units",
    capacity: "420,000 units / month",
    certs: ["FSC", "ISO 9001"],
    exportReady: false,
  },
  {
    name: "Palm Kernel Shell (PKS) & Biomass Pellets",
    category: "Industrial",
    origin: "Banjarmasin, South Kalimantan",
    moq: "25 MT",
    capacity: "1,500 MT / month",
    certs: ["GGL Ready", "SGS Moisture Verified"],
    exportReady: true,
  },
];

function ProductsCatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const initialQuery = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [query, setQuery] = useState(initialQuery);

  const categoryTabs = ["All", ...PRODUCT_CATEGORIES.map((c) => c.name)];

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG_PRODUCTS.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }
      if (q) {
        const hay = `${item.name} ${item.category} ${item.origin} ${item.certs.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, query]);

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <section className="bg-[#0B1F3A] text-white py-14 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-200 mb-3">
            Product &amp; Commodity Catalog
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Explore Indonesia’s Supply Network
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl">
            Browse verified agricultural commodities, food ingredients, industrial
            materials, seafood, and manufactured goods across {SUPPLIERS_DATA.length}+
            featured export-ready profiles.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-8">
          <div className="flex overflow-x-auto no-scrollbar gap-2 pb-1">
            {categoryTabs.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-md text-xs font-semibold border whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                    : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center bg-white border border-slate-300 rounded-md px-3.5 py-2.5 w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter products or origin..."
              className="w-full text-sm text-slate-900 placeholder-slate-400 outline-none bg-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProducts.map((product) => (
            <div
              key={product.name}
              className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-800 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded">
                    {product.category}
                  </span>
                  {product.exportReady && (
                    <span className="inline-flex items-center gap-1 text-xs text-[#0B1F3A] font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-800" />
                      Export Ready
                    </span>
                  )}
                </div>

                <h2 className="font-heading text-lg font-bold text-[#0B1F3A] mb-2">
                  {product.name}
                </h2>

                <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{product.origin}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 p-3 rounded-md bg-slate-50 border border-slate-200/70 mb-4 text-xs">
                  <div>
                    <div className="text-[11px] uppercase text-slate-500">MOQ</div>
                    <div className="font-bold text-[#0B1F3A] mt-0.5">{product.moq}</div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase text-slate-500">Capacity</div>
                    <div className="font-bold text-[#0B1F3A] mt-0.5">
                      {product.capacity}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {product.certs.map((cert) => (
                    <span
                      key={cert}
                      className="text-[11px] text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href="/#rfq"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-[#0B1F3A] hover:bg-[#132d52] text-white py-2.5 px-4 rounded-md text-xs font-semibold transition-colors"
              >
                Request Quotation
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center text-sm text-slate-500">
          Loading catalog...
        </div>
      }
    >
      <ProductsCatalogContent />
    </Suspense>
  );
}
