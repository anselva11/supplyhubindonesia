"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, ArrowRight, User, Building2, CheckCircle2 } from "lucide-react";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-[80vh] bg-slate-50 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-lg p-8 shadow-sm">
        <div className="mb-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-800 mb-2">
            Buyer Account Registration
          </p>
          <h1 className="font-heading text-2xl font-bold text-[#0B1F3A] mb-1.5">
            Create Your Supply Hub Account
          </h1>
          <p className="text-sm text-slate-600">
            Start sourcing from verified Indonesian producers with structured RFQ and QC
            support.
          </p>
        </div>

        {submitted ? (
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 text-center">
            <CheckCircle2 className="w-8 h-8 text-blue-800 mx-auto mb-3" />
            <p className="text-sm font-semibold text-[#0B1F3A] mb-1">
              Buyer Registration Submitted
            </p>
            <p className="text-xs text-slate-600 mb-4">
              Account request registered for <strong>{company || name}</strong> ({email}).
            </p>
            <Link
              href="/#rfq"
              className="inline-flex items-center justify-center bg-[#0B1F3A] text-white px-4 py-2 rounded-md text-xs font-semibold"
            >
              Submit an RFQ
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                className="block text-xs font-semibold text-slate-700 mb-1.5"
                htmlFor="name"
              >
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-md focus:border-[#0B1F3A] text-sm text-slate-900 placeholder-slate-400 outline-none"
                  placeholder="Full name"
                  required
                />
              </div>
            </div>

            <div>
              <label
                className="block text-xs font-semibold text-slate-700 mb-1.5"
                htmlFor="company"
              >
                Company Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Building2 className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-md focus:border-[#0B1F3A] text-sm text-slate-900 placeholder-slate-400 outline-none"
                  placeholder="Company / Trading Firm"
                  required
                />
              </div>
            </div>

            <div>
              <label
                className="block text-xs font-semibold text-slate-700 mb-1.5"
                htmlFor="email"
              >
                Business Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-md focus:border-[#0B1F3A] text-sm text-slate-900 placeholder-slate-400 outline-none"
                  placeholder="sourcing@company.com"
                  required
                />
              </div>
            </div>

            <div>
              <label
                className="block text-xs font-semibold text-slate-700 mb-1.5"
                htmlFor="password"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-md focus:border-[#0B1F3A] text-sm text-slate-900 placeholder-slate-400 outline-none"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0B1F3A] hover:bg-[#132d52] text-white py-3 px-4 rounded-md text-sm font-semibold transition-colors"
            >
              Create Account
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-xs text-slate-600">
          Already have an account?{" "}
          <Link href="/sign-in" className="text-blue-800 font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
