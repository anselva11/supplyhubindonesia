const STEPS = [
  {
    num: "01",
    title: "Tell Us What You Need",
    description: "Submit your sourcing requirement.",
  },
  {
    num: "02",
    title: "We Match Suppliers",
    description: "Supply Hub identifies suitable verified suppliers.",
  },
  {
    num: "03",
    title: "Compare & Negotiate",
    description: "Review quotations and supplier capabilities.",
  },
  {
    num: "04",
    title: "QC & Logistics",
    description: "Coordinate quality control and delivery.",
  },
  {
    num: "05",
    title: "Receive & Repeat",
    description: "Complete the transaction and build recurring supply relationships.",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <div className="w-10 h-0.5 bg-[#0B1F3A] mb-4" />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-800 mb-2">
            Procurement Process
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-3">
            How It Works
          </h2>
          <p className="text-base text-slate-600">
            A clear five-step corporate sourcing process designed for dependability and
            long-term supply continuity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-bold text-blue-800 tracking-wider mb-3">
                  STEP {step.num}
                </div>
                <h3 className="font-heading text-base font-bold text-[#0B1F3A] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
              <div className="mt-6 h-0.5 w-8 bg-slate-200" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
