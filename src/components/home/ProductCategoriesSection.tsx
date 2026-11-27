import Link from "next/link";
import {
  Sprout,
  UtensilsCrossed,
  Flame,
  Factory,
  Fish,
  Layers,
  ArrowRight,
} from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/supplyhub";

const CATEGORY_ICONS = [Sprout, UtensilsCrossed, Flame, Factory, Fish, Layers];

export default function ProductCategoriesSection() {
  return (
    <section
      id="categories"
      className="py-20 lg:py-24 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <div className="w-10 h-0.5 bg-[#0B1F3A] mb-4" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-800 mb-2">
              Product Categories
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-3">
              Explore Indonesia’s Supply Network
            </h2>
            <p className="text-base text-slate-600">
              Primary commodity and manufacturing sectors sourced across Indonesia’s key
              producing regions.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-blue-800 transition-colors shrink-0"
          >
            View All Categories
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile: Horizontal scrolling category cards; Desktop: 3-column grid */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
          {PRODUCT_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[idx] ?? Layers;
            return (
              <Link
                key={category.slug}
                href={`/products?category=${encodeURIComponent(category.name)}`}
                className="min-w-[275px] sm:min-w-[295px] md:min-w-0 snap-start corp-card corp-card-hover rounded-lg overflow-hidden flex flex-col justify-between group"
              >
                <div className="relative h-28 bg-gradient-to-br from-[#0B1F3A] to-[#163663] p-5 flex flex-col justify-between overflow-hidden">
                  <Icon
                    aria-hidden="true"
                    className="w-20 h-20 text-white/[0.08] absolute -right-2 -bottom-3 pointer-events-none"
                  />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-blue-100 bg-white/10 px-2.5 py-0.5 rounded">
                      {category.suppliersCount}
                    </span>
                    <Icon className="w-5 h-5 text-blue-200" />
                  </div>
                  <div className="relative z-10 text-xs text-slate-300">
                    Origin: {category.originHubs}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#0B1F3A] group-hover:text-blue-800 transition-colors mb-2">
                      {category.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {category.items}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0B1F3A]">
                    <span>Explore {category.name}</span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-800 transition-colors" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
