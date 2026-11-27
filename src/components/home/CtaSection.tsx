import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CtaSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#0B1F3A] text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200 mb-4">
          Supply Hub Indonesia
        </p>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-5">
          Ready to Build a Better Supply Chain?
        </h2>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto mb-9">
          Whether you are looking for reliable suppliers or new B2B markets, Supply Hub
          Indonesia connects the right supply with the right demand.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
          <Link
            href="/#rfq"
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-[#0B1F3A] px-7 py-3.5 rounded-md text-sm font-semibold transition-colors"
          >
            Start Sourcing
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/become-supplier"
            className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/30 px-7 py-3.5 rounded-md text-sm font-semibold transition-colors"
          >
            Become a Supplier
          </Link>
        </div>
      </div>
    </section>
  );
}
