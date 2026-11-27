const METRICS = [
  { value: "500+", label: "Verified Suppliers" },
  { value: "1,000+", label: "Products" },
  { value: "20+", label: "Product Categories" },
  { value: "10+", label: "Markets Served" },
];

export default function TrustBar() {
  return (
    <section
      aria-label="Platform Scale Metrics"
      className="bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="lg:max-w-xs">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-800 mb-1">
              Scale &amp; Reach
            </p>
            <h2 className="font-heading text-xl font-bold text-[#0B1F3A]">
              Built for Modern B2B Procurement
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-0 lg:flex-1 lg:divide-x lg:divide-slate-200">
            {METRICS.map((metric) => (
              <div key={metric.label} className="lg:px-8 first:lg:pl-0 last:lg:pr-0">
                <div className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                  {metric.value}
                </div>
                <div className="mt-1 text-sm font-medium text-slate-600">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
