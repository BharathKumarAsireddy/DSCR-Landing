"use client";
import { useState } from "react";

const faqs = [
  {
    q: "What is a DSCR loan?",
    a: "A DSCR (Debt Service Coverage Ratio) loan is a type of investment property mortgage where lenders qualify you based on the rental income of the property rather than your personal income. If the property's rental income covers the mortgage payment, you can qualify — no tax returns or W-2s needed.",
  },
  {
    q: "Who qualifies for a DSCR loan?",
    a: "DSCR loans are designed for real estate investors purchasing or refinancing non-owner-occupied rental properties. They're ideal for self-employed borrowers, business owners, and investors with multiple properties who may have complex tax returns.",
  },
  {
    q: "How much do I need to put down?",
    a: "DSCR loans typically require a minimum down payment of 20–25% for purchase transactions. The exact amount depends on your credit score, the property type, and the lender's guidelines.",
  },
  {
    q: "Are DSCR loans available in Florida?",
    a: "Absolutely. We specialize in DSCR loans across the entire state of Florida, from Miami to Jacksonville, Tampa to Orlando, and everywhere in between. Florida's strong rental market makes it an ideal state for DSCR investment financing.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20" style={{ background: "#EBF5FF" }}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">Got Questions?</p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Frequently Asked Questions</h2>
          <p className="text-gray-500 mt-3 text-base">Everything you need to know about DSCR loans in Florida.</p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`rounded-xl overflow-hidden transition-all bg-white shadow-sm ${open === i ? "ring-1 ring-blue-200" : ""}`}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left group"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className={`font-semibold text-base ${open === i ? "text-blue-700" : "text-gray-900"}`}>
                  {faq.q}
                </span>
                <span className={`ml-4 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${open === i ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-500 group-hover:bg-blue-50"}`}>
                  <svg className={`w-4 h-4 transition-transform ${open === i ? "rotate-45" : ""}`} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </button>

              {open === i && (
                <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 bg-blue-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-2">Still Have Questions?</h3>
          <p className="text-blue-100 mb-6">Our DSCR loan specialists are ready to answer any questions and help you get started.</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 font-bold px-7 py-3 rounded-full transition-colors"
          >
            Get a Free Consultation
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
