"use client";

import { useState } from "react";

interface ProductActionsProps {
  productTitle: string;
  accentColor: string;
  layout?: "hero" | "footer";
}

export default function ProductActions({ productTitle, accentColor, layout = "hero" }: ProductActionsProps) {
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmitEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setTimeout(() => {
        setIsEnquiryModalOpen(false);
        setSubmitSuccess(false);
        setFormData({ name: "", email: "", company: "", message: "" });
      }, 2000);
    }, 1200);
  };

  return (
    <>
      {layout === "hero" ? (
        <div className="flex flex-wrap gap-4 max-sm:flex-col">
          <button 
            onClick={() => setIsEnquiryModalOpen(true)}
            className="btn-primary w-auto max-sm:w-full" 
            style={{ backgroundColor: accentColor, borderColor: accentColor }}
          >
            Request Technical Quote
          </button>
          <a 
            href="#contact" 
            className="inline-flex items-center justify-center py-3 px-9 text-[0.8rem] font-semibold uppercase tracking-wider text-slate-700 bg-white/20 border border-slate-200 cursor-pointer transition-all duration-200 rounded-full hover:border-slate-400 hover:bg-slate-50 hover:-translate-y-[1px] w-auto max-sm:w-full"
          >
            Contact Sales
          </a>
        </div>
      ) : (
        <div className="flex gap-4 justify-center flex-wrap">
          <button 
            onClick={() => setIsEnquiryModalOpen(true)}
            className="btn-primary" 
            style={{ backgroundColor: accentColor, borderColor: accentColor }}
          >
            Request Project Quote
          </button>
          <a 
            href="mailto:sales@eastwind.sa" 
            className="inline-flex items-center justify-center py-3 px-9 text-[0.8rem] font-semibold uppercase tracking-wider text-slate-700 bg-white/20 border border-slate-200 cursor-pointer transition-all duration-200 rounded-full hover:border-slate-400 hover:bg-slate-50 hover:-translate-y-[1px]"
          >
            Email Engineering Team
          </a>
        </div>
      )}

      {/* Quote Request Modal */}
      {isEnquiryModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-[6px] flex items-center justify-center z-[9999] p-6">
          <div className="spatial-panel bg-white/90 backdrop-blur-2xl max-w-[500px] w-full p-10 max-sm:p-6 relative border border-slate-200/50 shadow-[0_30px_60px_-15px_rgba(15,23,42,0.12)]">
            <button 
              onClick={() => setIsEnquiryModalOpen(false)}
              className="absolute top-5 right-5 bg-none border-none text-[1.5rem] cursor-pointer text-slate-400 hover:text-slate-900 transition-colors"
            >
              ×
            </button>

            {submitSuccess ? (
              <div className="text-center py-10">
                <span className="text-5xl text-[#c22026]">✓</span>
                <h3 className="text-xl font-extrabold text-slate-900 mt-4 mb-3 uppercase tracking-tight">Quote Request Received</h3>
                <p className="text-slate-600 m-0 leading-normal font-semibold">Thank you. Our industrial engineering team will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitEnquiry}>
                <h3 className="text-[1.6rem] font-bold text-slate-900 mb-2 uppercase tracking-tight">Request Technical Quote</h3>
                <p className="text-[0.85rem] text-slate-500 mb-6 font-semibold">{productTitle}</p>

                <div className="flex flex-col gap-4 mb-7">
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="p-[12px_16px] rounded-lg border border-slate-200 bg-white/80 text-slate-800 placeholder-slate-400 text-[0.95rem] outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-200 transition-all" 
                  />
                  <input 
                    type="email" 
                    placeholder="Corporate Email" 
                    required 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="p-[12px_16px] rounded-lg border border-slate-200 bg-white/80 text-slate-800 placeholder-slate-400 text-[0.95rem] outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-200 transition-all" 
                  />
                  <input 
                    type="text" 
                    placeholder="Company Name" 
                    required 
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="p-[12px_16px] rounded-lg border border-slate-200 bg-white/80 text-slate-800 placeholder-slate-400 text-[0.95rem] outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-200 transition-all" 
                  />
                  <textarea 
                    placeholder="Enquiry Details" 
                    rows={4} 
                    required 
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="p-[12px_16px] rounded-lg border border-slate-200 bg-white/80 text-slate-800 placeholder-slate-400 text-[0.95rem] outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-200 transition-all resize-none" 
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn-primary w-full h-12" 
                  style={{ backgroundColor: accentColor, borderColor: accentColor }}
                >
                  {isSubmitting ? "Submitting Request..." : "Submit Quote Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
