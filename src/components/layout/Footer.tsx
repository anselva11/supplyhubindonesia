import Link from "next/link";
import BrandLogo from "./BrandLogo";

const FOOTER_COLUMNS = [
  {
    heading: "Company",
    links: [
      { label: "About", href: "/#about" },
      { label: "Contact", href: "/#rfq" },
      { label: "Careers", href: "/#about" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "Sourcing", href: "/#for-buyers" },
      { label: "Procurement", href: "/#how-it-works" },
      { label: "QC", href: "/#solutions" },
      { label: "Logistics", href: "/logistics" },
      { label: "Export", href: "/#global-trade" },
    ],
  },
  {
    heading: "Network",
    links: [
      { label: "Suppliers", href: "/suppliers" },
      { label: "Buyers", href: "/#for-buyers" },
      { label: "Partners", href: "/#solutions" },
      { label: "Hansai Shipping Line", href: "https://hansaishippingline.vercel.app" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Insights", href: "/#insights" },
      { label: "Market Intelligence", href: "/#insights" },
      { label: "FAQ", href: "/#how-it-works" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/#about" },
      { label: "Terms", href: "/#about" },
      { label: "Supplier Terms", href: "/become-supplier" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#071426] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-8 pb-12 border-b border-slate-800">
          {/* Brand Column */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2 pr-4">
            <BrandLogo variant="dark" href="/" />
            <p className="mt-4 text-sm font-semibold text-white">
              Connecting Indonesia’s Supply to Global Demand.
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-400 max-w-xs">
              B2B sourcing, procurement, supplier verification, quality control, and
              trade coordination connecting Indonesian suppliers with domestic and
              international buyers.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <span>Jakarta, Indonesia</span>
              <span>&bull;</span>
              <span>trade@supplyhub.id</span>
            </div>
          </div>

          {/* 5 Link Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 mb-4">
                {col.heading}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-slate-300 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-slate-500">
          <p>© 2026 Supply Hub Indonesia. All rights reserved.</p>
          <p>Supply Hub Indonesia &bull; B2B Sourcing &amp; Trade Network</p>
        </div>
      </div>
    </footer>
  );
}
