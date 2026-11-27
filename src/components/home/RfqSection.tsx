"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";

interface RfqFormState {
  productName: string;
  quantity: string;
  specification: string;
  targetPrice: string;
  deliveryLocation: string;
  requiredDeliveryDate: string;
  certificationRequirements: string;
  additionalNotes: string;
  includeHansaiLogistics: boolean;
  preferredIncoterm: string;
}

const INITIAL_FORM: RfqFormState = {
  productName: "",
  quantity: "",
  specification: "",
  targetPrice: "",
  deliveryLocation: "",
  requiredDeliveryDate: "",
  certificationRequirements: "",
  additionalNotes: "",
  includeHansaiLogistics: true,
  preferredIncoterm: "FOB",
};

export default function RfqSection() {
  const [form, setForm] = useState<RfqFormState>(INITIAL_FORM);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const custom = event as CustomEvent<{
        productName?: string;
        supplierName?: string;
        certifications?: string;
      }>;
      const detail = custom.detail;
      if (!detail) return;
      setSubmittedRef(null);
      setForm((prev) => ({
        ...prev,
        productName: detail.productName || prev.productName,
        certificationRequirements:
          detail.certifications || prev.certificationRequirements,
        additionalNotes: detail.supplierName
          ? `Preferred supplier inquiry: ${detail.supplierName}`
          : prev.additionalNotes,
      }));
    };

    window.addEventListener("supplyhub:prefill-rfq", handlePrefill);
    return () => window.removeEventListener("supplyhub:prefill-rfq", handlePrefill);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setSubmittedRef(`RFQ-${randomCode}`);
  };

  return (
    <section id="rfq" className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Context Column */}
          <div className="lg:col-span-5">
            <div className="w-10 h-0.5 bg-[#0B1F3A] mb-4" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-800 mb-2">
              Request for Quotation
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-4">
              Tell Us What You Need.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-8">
              Share your sourcing specification, required volume, certifications, and
              delivery destination. Our procurement team coordinates supplier matching,
              sample verification, and commercial quotations.
            </p>

            <div className="space-y-4">
              <div className="rounded-lg border border-slate-200 bg-white p-5 flex items-start gap-3.5">
                <ShieldCheck className="w-5 h-5 text-blue-800 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#0B1F3A]">
                    Verified Supplier Matching
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Your inquiry is routed only to verified suppliers with confirmed
                    production capacity and compliance credentials.
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-5 flex items-start gap-3.5">
                <FileCheck2 className="w-5 h-5 text-blue-800 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#0B1F3A]">
                    Commercial &amp; Logistics Alignment
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Receive structured quotations covering pricing, MOQ, Incoterms (FOB,
                    CIF, DDP), and inspection timelines.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Corporate Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-sm">
              {submittedRef ? (
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 sm:p-8 text-center">
                  <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-800 mx-auto mb-4">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-blue-800 mb-2">
                    Reference {submittedRef}
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#0B1F3A] mb-2">
                    Supply Hub will match your requirements with suitable suppliers.
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto mb-6">
                    We have recorded your requirement for{" "}
                    <strong className="text-slate-900">
                      {form.productName || "your product"}
                    </strong>{" "}
                    ({form.quantity || "custom volume"}) for delivery to{" "}
                    <strong className="text-slate-900">
                      {form.deliveryLocation || "specified destination"}
                    </strong>{" "}
                    under <strong className="text-slate-900">{form.preferredIncoterm}</strong>
                    {form.includeHansaiLogistics
                      ? ", including integrated freight & customs quotation via Hansai Shipping Line."
                      : "."}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setForm(INITIAL_FORM);
                    }}
                    className="inline-flex items-center justify-center bg-[#0B1F3A] hover:bg-[#132d52] text-white px-5 py-2.5 rounded-md text-xs font-semibold transition-colors"
                  >
                    Submit Another RFQ
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="rfq-productName"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Product Name *
                      </label>
                      <input
                        id="rfq-productName"
                        name="productName"
                        type="text"
                        required
                        value={form.productName}
                        onChange={handleChange}
                        placeholder="e.g., Organic Coconut Sugar"
                        className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-[#0B1F3A]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-quantity"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Quantity *
                      </label>
                      <input
                        id="rfq-quantity"
                        name="quantity"
                        type="text"
                        required
                        value={form.quantity}
                        onChange={handleChange}
                        placeholder="e.g., 10 MT / month"
                        className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-[#0B1F3A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-specification"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Specification *
                    </label>
                    <input
                      id="rfq-specification"
                      name="specification"
                      type="text"
                      required
                      value={form.specification}
                      onChange={handleChange}
                      placeholder="Mesh size, moisture max %, grade, packaging format"
                      className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-[#0B1F3A]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="rfq-targetPrice"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Target Price
                      </label>
                      <input
                        id="rfq-targetPrice"
                        name="targetPrice"
                        type="text"
                        value={form.targetPrice}
                        onChange={handleChange}
                        placeholder="e.g., USD 2,150 / MT FOB"
                        className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-[#0B1F3A]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-deliveryLocation"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Delivery Location *
                      </label>
                      <input
                        id="rfq-deliveryLocation"
                        name="deliveryLocation"
                        type="text"
                        required
                        value={form.deliveryLocation}
                        onChange={handleChange}
                        placeholder="e.g., Port of Rotterdam / Jakarta"
                        className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-[#0B1F3A]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="rfq-requiredDeliveryDate"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Required Delivery Date
                      </label>
                      <input
                        id="rfq-requiredDeliveryDate"
                        name="requiredDeliveryDate"
                        type="date"
                        value={form.requiredDeliveryDate}
                        onChange={handleChange}
                        className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0B1F3A]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-certificationRequirements"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Certification Requirements
                      </label>
                      <input
                        id="rfq-certificationRequirements"
                        name="certificationRequirements"
                        type="text"
                        value={form.certificationRequirements}
                        onChange={handleChange}
                        placeholder="e.g., ISO 22000, Halal, USDA Organic"
                        className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-[#0B1F3A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-additionalNotes"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Additional Notes
                    </label>
                    <textarea
                      id="rfq-additionalNotes"
                      name="additionalNotes"
                      rows={3}
                      value={form.additionalNotes}
                      onChange={handleChange}
                      placeholder="Incoterms preference, sample requirements, recurring schedule, or inspection notes..."
                      className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-[#0B1F3A]"
                    />
                  </div>

                  {/* Integrated Hansai Shipping Line Coordination Option */}
                  <div className="rounded-md border border-slate-200 bg-slate-50 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <label className="flex items-start sm:items-center gap-2.5 cursor-pointer text-xs text-slate-700">
                      <input
                        type="checkbox"
                        checked={form.includeHansaiLogistics}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            includeHansaiLogistics: e.target.checked,
                          }))
                        }
                        className="mt-0.5 sm:mt-0 rounded border-slate-300 text-blue-800 focus:ring-blue-800"
                      />
                      <span>
                        <strong className="text-[#0B1F3A]">
                          Include freight &amp; customs quote
                        </strong>{" "}
                        with Hansai Shipping Line
                      </span>
                    </label>

                    <select
                      aria-label="Preferred Incoterms"
                      value={form.preferredIncoterm}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          preferredIncoterm: e.target.value,
                        }))
                      }
                      className="bg-white border border-slate-300 rounded px-2.5 py-1.5 text-xs font-semibold text-[#0B1F3A] outline-none"
                    >
                      <option value="FOB">Incoterm: FOB</option>
                      <option value="CIF">Incoterm: CIF</option>
                      <option value="CNF">Incoterm: CNF</option>
                      <option value="DDP">Incoterm: DDP</option>
                      <option value="EXW">Incoterm: EXW</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#0B1F3A] hover:bg-[#132d52] text-white py-3.5 px-6 rounded-md text-sm font-semibold transition-colors"
                  >
                    Submit RFQ
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
