import SupplierDiscoverySection from "@/components/home/SupplierDiscoverySection";
import VerificationSystemSection from "@/components/home/VerificationSystemSection";
import RfqSection from "@/components/home/RfqSection";

export default function SuppliersPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#0B1F3A] text-white py-14 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-200 mb-3">
            Verified Indonesian Supplier Directory
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight mb-4 max-w-3xl">
            Source Directly from Verified Indonesian Suppliers.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Filter suppliers by product category, Indonesian production region, MOQ,
            capacity, certifications, and Supply Hub verification tier.
          </p>
        </div>
      </section>

      <SupplierDiscoverySection compactHeader />
      <VerificationSystemSection />
      <RfqSection />
    </div>
  );
}
