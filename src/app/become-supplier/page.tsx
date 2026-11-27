import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  FileText,
  Globe,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import VerificationSystemSection from "@/components/home/VerificationSystemSection";

const SUPPLIER_BENEFITS = [
  {
    icon: Globe,
    title: "Qualified B2B Market Access",
    desc: "Connect directly with verified domestic enterprises and international buyers across 10+ destination markets.",
  },
  {
    icon: FileText,
    title: "Structured RFQ Opportunities",
    desc: "Receive vetted quotation requests matched to your production capacity, certifications, and MOQ capabilities.",
  },
  {
    icon: ShieldCheck,
    title: "Verification Credentials",
    desc: "Earn Supply Hub Verified credentials to demonstrate legal, operational, quality, and export readiness.",
  },
  {
    icon: TrendingUp,
    title: "Export & Recurring Support",
    desc: "Access commercial coordination, quality control support, and export documentation guidance to win repeat contracts.",
  },
];

export default function BecomeSupplierPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-24 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/10 border border-white/15 text-blue-100 text-xs font-semibold uppercase tracking-wider mb-5">
              <BadgeCheck className="w-4 h-4" />
              Supplier Partnership Program
            </div>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight mb-5 leading-tight">
              Turn Your Supply into New Business Opportunities.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mb-8">
              Supply Hub Indonesia helps Indonesian manufacturers, processors, and
              commodity cooperatives reach qualified B2B buyers domestically and globally.
            </p>
            <div className="flex flex-col sm:flex-row gap-3.5">
              <Link
                href="/register-supplier"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-[#0B1F3A] px-6 py-3.5 rounded-md text-sm font-semibold transition-colors"
              >
                Join Supply Hub
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/#rfq"
                className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/25 px-6 py-3.5 rounded-md text-sm font-semibold transition-colors"
              >
                Contact Commercial Team
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg border border-white/15 bg-[#071426] p-6 sm:p-7">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-200 mb-5">
                <Building2 className="w-4 h-4" />
                Onboarding Process
              </div>
              <ol className="space-y-4">
                {[
                  "Submit company entity & facility profile",
                  "Complete Supply Hub four-tier verification",
                  "Publish standardized product & capacity details",
                  "Receive qualified buyer RFQs and export leads",
                ].map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="text-xs font-bold text-blue-200 bg-white/10 border border-white/10 rounded w-7 h-7 flex items-center justify-center shrink-0">
                      0{i + 1}
                    </span>
                    <span className="text-sm text-slate-200 pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SUPPLIER_BENEFITS.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="border border-slate-200 rounded-lg p-6 bg-slate-50/70"
                >
                  <div className="w-10 h-10 rounded-md bg-white border border-slate-200 flex items-center justify-center text-blue-800 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-heading text-base font-bold text-[#0B1F3A] mb-2">
                    {b.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <VerificationSystemSection />
    </div>
  );
}
