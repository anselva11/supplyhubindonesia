"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Suppliers", href: "/#suppliers" },
  { label: "Products", href: "/#categories" },
  { label: "Logistics", href: "/logistics" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Solutions", href: "/#solutions" },
  { label: "About", href: "/#about" },
  { label: "Insights", href: "/#insights" },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-200 border-b border-slate-200 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[74px] gap-4">
          <BrandLogo variant="light" href="/" />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-slate-600 hover:text-[#0B1F3A] transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Tablet / Smaller Laptop Navigation */}
          <nav
            aria-label="Compact Primary Navigation"
            className="hidden lg:flex xl:hidden items-center gap-5"
          >
            {NAV_LINKS.slice(0, 5).map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-slate-600 hover:text-[#0B1F3A] transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Side Corporate Actions */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <Link
              href="/#for-buyers"
              className="text-sm font-medium text-slate-700 hover:text-[#0B1F3A] transition-colors whitespace-nowrap"
            >
              For Buyers
            </Link>
            <Link
              href="/#for-suppliers"
              className="text-sm font-medium text-slate-700 hover:text-[#0B1F3A] transition-colors whitespace-nowrap"
            >
              For Suppliers
            </Link>
            <div className="h-4 w-px bg-slate-200" />
            <Link
              href="/#rfq"
              className="inline-flex items-center justify-center bg-[#0B1F3A] hover:bg-[#132d52] text-white px-5 py-2.5 rounded-md text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Request Sourcing
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/#rfq"
              className="hidden sm:inline-flex items-center bg-[#0B1F3A] text-white px-3.5 py-2 rounded-md text-xs font-semibold"
            >
              Request Sourcing
            </Link>
            <button
              type="button"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-lg">
          <div className="px-4 py-5 space-y-4">
            <div className="flex flex-col divide-y divide-slate-100">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3 text-sm font-medium text-slate-700 hover:text-[#0B1F3A]"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 grid grid-cols-2 gap-3">
              <Link
                href="/#for-buyers"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-center py-2.5 rounded-md text-sm font-semibold text-[#0B1F3A] border border-slate-300 bg-white"
              >
                For Buyers
              </Link>
              <Link
                href="/#for-suppliers"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-center py-2.5 rounded-md text-sm font-semibold text-[#0B1F3A] border border-slate-300 bg-white"
              >
                For Suppliers
              </Link>
            </div>

            <Link
              href="/#rfq"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-center bg-[#0B1F3A] hover:bg-[#132d52] text-white py-3 rounded-md text-sm font-semibold"
            >
              Request Sourcing
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
