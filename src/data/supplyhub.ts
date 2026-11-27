export type VerificationLevel =
  | "Basic Verified"
  | "Business Verified"
  | "Quality Verified"
  | "Export Ready";

export interface SupplierRecord {
  id: string;
  name: string;
  location: string;
  region: string;
  category: string;
  mainProducts: string[];
  capacity: string;
  capacityTier: "Small-Scale" | "Mid-Scale" | "Industrial";
  moq: string;
  moqTier: "Under 500 kg" | "500 kg – 5 MT" | "5 MT+";
  verificationLevel: VerificationLevel;
  exportReady: boolean;
  certifications: string[];
  leadTime: string;
  marketsServed: string[];
}

export const SUPPLIERS_DATA: SupplierRecord[] = [
  {
    id: "SUP-ID-0104",
    name: "PT Nusantara Agro Coco",
    location: "Purwokerto, Central Java",
    region: "Java",
    category: "Agriculture",
    mainProducts: ["Organic Coconut Sugar", "Liquid Coconut Nectar", "Desiccated Coconut"],
    capacity: "180 MT / month",
    capacityTier: "Industrial",
    moq: "1 MT",
    moqTier: "500 kg – 5 MT",
    verificationLevel: "Export Ready",
    exportReady: true,
    certifications: ["USDA Organic", "EU Organic", "HACCP", "Halal"],
    leadTime: "14–21 days",
    marketsServed: ["Europe", "North America", "Australia"],
  },
  {
    id: "SUP-ID-0218",
    name: "CV Bara Prima Energi",
    location: "Semarang, Central Java",
    region: "Java",
    category: "Industrial",
    mainProducts: ["Coconut Shell Charcoal Briquettes", "Shisha Cube Briquettes", "BBQ Hexagonal"],
    capacity: "250 MT / month",
    capacityTier: "Industrial",
    moq: "18 MT (1x20ft FCL)",
    moqTier: "5 MT+",
    verificationLevel: "Export Ready",
    exportReady: true,
    certifications: ["ISO 9001", "SGS Lab Tested", "MSDS"],
    leadTime: "18–25 days",
    marketsServed: ["Middle East", "Europe", "Asia"],
  },
  {
    id: "SUP-ID-0342",
    name: "PT Celebes Kakao Sentosa",
    location: "Makassar, South Sulawesi",
    region: "Sulawesi",
    category: "Agriculture",
    mainProducts: ["Fermented Cocoa Beans", "Natural Cocoa Powder", "Cocoa Butter"],
    capacity: "120 MT / month",
    capacityTier: "Industrial",
    moq: "2 MT",
    moqTier: "500 kg – 5 MT",
    verificationLevel: "Export Ready",
    exportReady: true,
    certifications: ["UTZ / Rainforest", "ISO 22000", "Halal"],
    leadTime: "14–21 days",
    marketsServed: ["Europe", "Asia", "North America"],
  },
  {
    id: "SUP-ID-0419",
    name: "PT Tropika Virgin Oil",
    location: "Bitung, North Sulawesi",
    region: "Sulawesi",
    category: "Food & Beverage",
    mainProducts: ["Cold-Pressed VCO", "RBD Coconut Oil", "Coconut Flour"],
    capacity: "95 MT / month",
    capacityTier: "Mid-Scale",
    moq: "500 kg",
    moqTier: "500 kg – 5 MT",
    verificationLevel: "Quality Verified",
    exportReady: true,
    certifications: ["ISO 22000", "BPOM", "Halal", "Organic"],
    leadTime: "10–16 days",
    marketsServed: ["Asia", "Australia", "Middle East"],
  },
  {
    id: "SUP-ID-0511",
    name: "Koperasi Kopi Gayo Lestari",
    location: "Takengon, Aceh",
    region: "Sumatra",
    category: "Agriculture",
    mainProducts: ["Specialty Arabica Green Beans", "Mandheling Grade 1", "Washed Robusta"],
    capacity: "65 MT / month",
    capacityTier: "Mid-Scale",
    moq: "300 kg",
    moqTier: "Under 500 kg",
    verificationLevel: "Export Ready",
    exportReady: true,
    certifications: ["Fair Trade", "Organic", "SCA Graded"],
    leadTime: "12–18 days",
    marketsServed: ["North America", "Europe", "Asia"],
  },
  {
    id: "SUP-ID-0607",
    name: "PT Maluku Rempah Nusantara",
    location: "Surabaya, East Java",
    region: "Java",
    category: "Agriculture",
    mainProducts: ["Whole Cloves", "Nutmeg & Mace", "Cassia Cinnamon", "Black Pepper"],
    capacity: "80 MT / month",
    capacityTier: "Mid-Scale",
    moq: "500 kg",
    moqTier: "500 kg – 5 MT",
    verificationLevel: "Quality Verified",
    exportReady: true,
    certifications: ["ISO 22000", "ASTA Clean", "Phytosanitary"],
    leadTime: "10–14 days",
    marketsServed: ["Middle East", "Europe", "Asia"],
  },
  {
    id: "SUP-ID-0715",
    name: "PT Samudra Mina Ekspor",
    location: "Banyuwangi, East Java",
    region: "Java",
    category: "Seafood",
    mainProducts: ["Frozen Vannamei Shrimp", "Yellowfin Tuna Loin", "Cleaned Squid"],
    capacity: "140 MT / month",
    capacityTier: "Industrial",
    moq: "5 MT",
    moqTier: "5 MT+",
    verificationLevel: "Export Ready",
    exportReady: true,
    certifications: ["HACCP", "BRCGS", "EU Approval", "Halal"],
    leadTime: "14–20 days",
    marketsServed: ["Asia", "North America", "Europe"],
  },
  {
    id: "SUP-ID-0833",
    name: "PT Karton Kemas Mandiri",
    location: "Bekasi, West Java",
    region: "Java",
    category: "Manufacturing",
    mainProducts: ["Corrugated Export Cartons", "Food-Grade Kraft Boxes", "Molded Pulp Trays"],
    capacity: "420,000 units / month",
    capacityTier: "Industrial",
    moq: "2,000 units",
    moqTier: "Under 500 kg",
    verificationLevel: "Business Verified",
    exportReady: false,
    certifications: ["FSC", "ISO 9001"],
    leadTime: "10–15 days",
    marketsServed: ["Domestic Indonesia", "ASEAN"],
  },
  {
    id: "SUP-ID-0920",
    name: "CV Biomassa Kalimantan",
    location: "Banjarmasin, South Kalimantan",
    region: "Kalimantan",
    category: "Industrial",
    mainProducts: ["Palm Kernel Shell (PKS)", "Wood Pellets", "Bio-Briquettes"],
    capacity: "1,500 MT / month",
    capacityTier: "Industrial",
    moq: "25 MT",
    moqTier: "5 MT+",
    verificationLevel: "Basic Verified",
    exportReady: true,
    certifications: ["GGL Ready", "SGS Moisture Verified"],
    leadTime: "15–21 days",
    marketsServed: ["Asia"],
  },
];

export const SEARCH_SUGGESTIONS = [
  "Coconut Sugar",
  "Charcoal Briquettes",
  "Cocoa Beans",
  "VCO",
  "Coffee",
  "Spices",
];

export const PRODUCT_CATEGORIES = [
  {
    name: "Agriculture",
    slug: "agriculture",
    items: "Coconut, Coffee, Cocoa, Spices, Vanilla, Palm Sugar",
    suppliersCount: "180+ Verified Suppliers",
    originHubs: "Java, Sumatra, Sulawesi, Maluku",
    hsTag: "HS 09 / 17 / 18",
  },
  {
    name: "Food & Beverage",
    slug: "food-beverage",
    items: "Processed food, ingredients, frozen products",
    suppliersCount: "95+ Verified Suppliers",
    originHubs: "Greater Jakarta, East Java, Bali",
    hsTag: "HS 15 / 20 / 21",
  },
  {
    name: "Industrial",
    slug: "industrial",
    items: "Charcoal briquettes, biomass, raw materials",
    suppliersCount: "85+ Verified Suppliers",
    originHubs: "Central Java, Kalimantan, Sumatra",
    hsTag: "HS 44 / 27",
  },
  {
    name: "Manufacturing",
    slug: "manufacturing",
    items: "Packaging, furniture, components, consumer products",
    suppliersCount: "75+ Verified Suppliers",
    originHubs: "West Java, Central Java, Banten",
    hsTag: "HS 48 / 94",
  },
  {
    name: "Seafood",
    slug: "seafood",
    items: "Fish, shrimp, squid, processed seafood",
    suppliersCount: "45+ Verified Suppliers",
    originHubs: "East Java, Sulawesi, Maluku",
    hsTag: "HS 03 / 16",
  },
  {
    name: "Other Commodities",
    slug: "other-commodities",
    items: "Custom sourcing requirements",
    suppliersCount: "40+ Verified Suppliers",
    originHubs: "Archipelago-wide",
    hsTag: "CUSTOM RFQ",
  },
];

export const VERIFICATION_LEVELS: {
  tier: string;
  level: VerificationLevel;
  description: string;
  checks: string[];
}[] = [
  {
    tier: "Level 01",
    level: "Basic Verified",
    description: "Business identity and legal information.",
    checks: ["NIB & Business Registration", "Tax & Legal Entity Check", "Authorized Representative"],
  },
  {
    tier: "Level 02",
    level: "Business Verified",
    description: "Business operation, location, and production capability.",
    checks: ["Facility & Location Verification", "Monthly Production Capacity", "Operational Track Record"],
  },
  {
    tier: "Level 03",
    level: "Quality Verified",
    description: "Product specifications, quality requirements, and certifications.",
    checks: ["Lab & Spec Validation", "Halal / ISO / HACCP Review", "Sample Inspection Readiness"],
  },
  {
    tier: "Level 04",
    level: "Export Ready",
    description: "Export capability, documentation, and international logistics readiness.",
    checks: ["PEB / COO / Phytosanitary", "Container Loading Capability", "Incoterms FOB / CIF Experience"],
  },
];
