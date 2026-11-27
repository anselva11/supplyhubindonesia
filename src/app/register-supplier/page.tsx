"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Globe,
  CheckCircle2,
  Package,
} from "lucide-react";

export default function RegisterSupplierPage() {
  const [formData, setFormData] = useState({
    companyName: "",
    email: "",
    phone: "",
    province: "",
    mainCategory: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      <div className="lg:w-5/12 bg-[#0B1F3A] p-8 sm:p-12 lg:p-16 text-white flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-200 mb-4">
            Supplier Onboarding
          </p>
          <h1 className="font-heading text-3xl lg:text-4xl font-bold mb-5 leading-tight">
            Join Indonesia’s Verified B2B Supply Network.
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mb-10 max-w-md leading-relaxed">
            Register your company to complete Supply Hub verification and connect with
            qualified domestic and international B2B procurement teams.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-md bg-white/10 border border-white/15 flex items-center justify-center text-blue-200 shrink-0">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-heading text-sm font-bold mb-1">
                  10+ Export Markets
                </h2>
                <p className="text-slate-300 text-xs leading-relaxed">
                  Reach buyers across Asia, Middle East, Europe, North America, and
                  Australia.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-md bg-white/10 border border-white/15 flex items-center justify-center text-blue-200 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-heading text-sm font-bold mb-1">
                  Tiered Verification Credentials
                </h2>
                <p className="text-slate-300 text-xs leading-relaxed">
                  Build buyer confidence with Basic, Business, Quality, and Export Ready
                  verification levels.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-xs text-slate-400">
          Supply Hub Indonesia &bull; Supplier Verification Team
        </div>
      </div>

      <div className="w-full lg:w-7/12 flex items-center justify-center p-6 sm:p-12 lg:p-16 bg-white">
        <div className="w-full max-w-lg">
          {submitted ? (
            <div className="border border-slate-200 bg-slate-50 rounded-lg p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-800 mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="font-heading text-2xl font-bold text-[#0B1F3A] mb-2">
                Supplier Application Received
              </h2>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                Thank you, <strong className="text-slate-900">{formData.companyName}</strong>.
                Our supplier verification team will contact{" "}
                <strong className="text-slate-900">{formData.email}</strong> to begin
                document and capability onboarding.
              </p>
              <Link
                href="/"
                className="inline-flex items-center justify-center bg-[#0B1F3A] text-white px-5 py-2.5 rounded-md text-xs font-semibold"
              >
                Return to Home
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1F3A] mb-2">
                  Supplier Registration
                </h2>
                <p className="text-sm text-slate-600">
                  Provide your company details to initiate Supply Hub verification.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                    htmlFor="companyName"
                  >
                    Company / Cooperative Name *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      id="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-md focus:border-[#0B1F3A] bg-white text-sm text-slate-900 placeholder-slate-400 outline-none"
                      placeholder="PT Nusantara Agro Mandiri"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                      htmlFor="email"
                    >
                      Business Email *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-md focus:border-[#0B1F3A] bg-white text-sm text-slate-900 placeholder-slate-400 outline-none"
                        placeholder="export@company.co.id"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                      htmlFor="phone"
                    >
                      Phone / WhatsApp *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Phone className="w-4 h-4" />
                      </div>
                      <input
                        type="tel"
                        id="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-md focus:border-[#0B1F3A] bg-white text-sm text-slate-900 placeholder-slate-400 outline-none"
                        placeholder="+62 812 0000 0000"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                      htmlFor="province"
                    >
                      Production Location (Indonesia) *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <select
                        id="province"
                        value={formData.province}
                        onChange={handleChange}
                        className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-md focus:border-[#0B1F3A] bg-white text-sm text-slate-900 outline-none"
                        required
                      >
                        <option value="" disabled>
                          Select region...
                        </option>
                        <option value="Java">Java (Jakarta / West / Central / East)</option>
                        <option value="Sumatra">Sumatra</option>
                        <option value="Sulawesi">Sulawesi</option>
                        <option value="Kalimantan">Kalimantan</option>
                        <option value="Bali & Nusa Tenggara">Bali &amp; Nusa Tenggara</option>
                        <option value="Maluku & Papua">Maluku &amp; Papua</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                      htmlFor="mainCategory"
                    >
                      Primary Supply Category *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Package className="w-4 h-4" />
                      </div>
                      <select
                        id="mainCategory"
                        value={formData.mainCategory}
                        onChange={handleChange}
                        className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-md focus:border-[#0B1F3A] bg-white text-sm text-slate-900 outline-none"
                        required
                      >
                        <option value="" disabled>
                          Select category...
                        </option>
                        <option value="Agriculture">Agriculture</option>
                        <option value="Food & Beverage">Food &amp; Beverage</option>
                        <option value="Industrial">Industrial</option>
                        <option value="Manufacturing">Manufacturing</option>
                        <option value="Seafood">Seafood</option>
                        <option value="Other Commodities">Other Commodities</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0B1F3A] hover:bg-[#132d52] text-white py-3.5 px-5 rounded-md text-sm font-semibold transition-colors"
                >
                  Submit Supplier Application
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
