import { Check, ShieldCheck, BadgeCheck } from "lucide-react";
import { VERIFICATION_LEVELS } from "@/data/supplyhub";

export default function VerificationSystemSection() {
  return (
    <section className="py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <div className="w-10 h-0.5 bg-[#0B1F3A] mb-4" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-800 mb-2">
              Supplier Verification System
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-4">
              Know Who You’re Buying From.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Every supplier on Supply Hub Indonesia is evaluated against a structured
              four-level verification framework covering legal entity, facility
              operations, quality standards, and export readiness.
            </p>
          </div>

          {/* Corporate Verification Seal */}
          <div className="inline-flex items-center gap-3.5 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 shrink-0 self-start lg:self-auto">
            <div className="w-10 h-10 rounded-md bg-[#0B1F3A] flex items-center justify-center text-white">
              <BadgeCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.08em] text-[#0B1F3A]">
                SUPPLY HUB VERIFIED
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-blue-800 text-white text-[10px]">
                  ✓
                </span>
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                Four-Tier Supplier Accreditation
              </div>
            </div>
          </div>
        </div>

        {/* 4 Progressive Verification Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {VERIFICATION_LEVELS.map((tier) => {
            const isExportReady = tier.level === "Export Ready";
            return (
              <div
                key={tier.level}
                className={`rounded-lg p-6 border flex flex-col justify-between ${
                  isExportReady
                    ? "bg-[#0B1F3A] border-[#0B1F3A] text-white"
                    : "bg-white border-slate-200 text-slate-900"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded border ${
                        isExportReady
                          ? "bg-white/10 border-white/20 text-blue-100"
                          : "bg-slate-50 border-slate-200 text-slate-600"
                      }`}
                    >
                      {tier.tier}
                    </span>
                    <ShieldCheck
                      className={`w-4 h-4 ${
                        isExportReady ? "text-blue-200" : "text-blue-800"
                      }`}
                    />
                  </div>

                  <h3 className="font-heading text-lg font-bold mb-2">{tier.level}</h3>

                  <p
                    className={`text-sm leading-relaxed mb-5 ${
                      isExportReady ? "text-slate-200" : "text-slate-600"
                    }`}
                  >
                    {tier.description}
                  </p>
                </div>

                <div
                  className={`pt-4 border-t space-y-2 ${
                    isExportReady ? "border-white/15" : "border-slate-100"
                  }`}
                >
                  {tier.checks.map((check) => (
                    <div key={check} className="flex items-start gap-2 text-xs">
                      <Check
                        className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                          isExportReady ? "text-blue-200" : "text-blue-800"
                        }`}
                      />
                      <span className={isExportReady ? "text-slate-100" : "text-slate-600"}>
                        {check}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
