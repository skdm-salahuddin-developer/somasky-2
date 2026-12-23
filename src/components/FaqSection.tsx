"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "How long does each Sky Dining session last?",
    a: "Each Sky Dining session lasts approximately 60 minutes, including ascent, multi-course dining 100 feet above the vineyards, and descent.",
  },
  {
    q: "Is Sky Dining safe and are harnesses provided?",
    a: "Yes. Every guest is secured with certified 4-point safety harnesses, and our platform is engineered to international safety standards and operated by trained professionals.",
  },
  {
    q: "What happens if the weather is windy or rainy?",
    a: "Safety comes first. In case of strong wind or heavy rain, the session is postponed and you will be notified in advance to reschedule at no extra cost.",
  },
  {
    q: "Can I request vegetarian, vegan, or allergy-friendly menus?",
    a: "Yes. We offer vegetarian, vegan, and allergy-friendly menu options. Please mention your dietary preferences when booking.",
  },
  {
    q: "Can we add Wine with Glass or Photoshoot & Video to our booking?",
    a: "Yes, both Wine with Glass Addon and Photoshoot & Video packages can be added during checkout or up to 24 hours before your session.",
  },
  {
    q: "Can you provide any special requests & customization?",
    a: "Yes, please contact us on +91 91687 82828 and our team will be happy to arrange your special requests and customizations.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative z-10 py-24 px-6 bg-transparent border-t border-sky-400/10">
      <div className="mx-auto max-w-3xl">
        <div className="text-center space-y-2.5 mb-12">
          <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div>
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="text-base font-normal text-white/90 group-hover:text-[#2ea3f2] transition-colors">
                    {item.q}
                  </span>
                  <span
                    className={`text-[#2ea3f2] text-xl font-light transition-transform duration-300 ${isOpen ? "rotate-45" : ""
                      }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-5 text-sm text-white/55 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
