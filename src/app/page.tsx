import HeroSection from "@/components/home/HeroSection";
import TrustBar from "@/components/home/TrustBar";
import CoreSolutionSection from "@/components/home/CoreSolutionSection";
import ForBuyersSection from "@/components/home/ForBuyersSection";
import ForSuppliersSection from "@/components/home/ForSuppliersSection";
import VerificationSystemSection from "@/components/home/VerificationSystemSection";
import SupplierDiscoverySection from "@/components/home/SupplierDiscoverySection";
import ProductCategoriesSection from "@/components/home/ProductCategoriesSection";
import RfqSection from "@/components/home/RfqSection";
import SupplyChainNetworkSection from "@/components/home/SupplyChainNetworkSection";
import GlobalTradeSection from "@/components/home/GlobalTradeSection";
import BusinessIntelligenceSection from "@/components/home/BusinessIntelligenceSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import ServicesSection from "@/components/home/ServicesSection";
import CtaSection from "@/components/home/CtaSection";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <TrustBar />
      <CoreSolutionSection />
      <ForBuyersSection />
      <ForSuppliersSection />
      <VerificationSystemSection />
      <SupplierDiscoverySection />
      <ProductCategoriesSection />
      <RfqSection />
      <SupplyChainNetworkSection />
      <GlobalTradeSection />
      <BusinessIntelligenceSection />
      <HowItWorksSection />
      <ServicesSection />
      <CtaSection />
    </div>
  );
}
