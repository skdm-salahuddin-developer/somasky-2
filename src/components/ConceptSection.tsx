"use client";

import { useState } from "react";
import { SessionBookingModal, ALL_SKY_SESSIONS } from "@/src/components/SessionBookingModal";

export function ConceptSection() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <section id="concept" className="relative z-10 py-24 px-6 bg-transparent border-t border-sky-400/10">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Copy */}
        <div className="lg:col-span-6 space-y-6">
          <span className="inline-block text-[11px] font-semibold tracking-[0.3em] text-sky-400 uppercase">
            THE CONCEPT
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-light leading-[1.2] text-white">
            When was the last time{" "}
            <span className="text-white/75">you did something for the first time?</span>
          </h2>
          <p className="text-base text-white/65 leading-relaxed max-w-lg">
            Dinner in the Sky lifts you 50 meters above the everyday. Enjoy a gourmet menu
            prepared by our chef right before your eyes – an experience between adrenaline and
            elegance.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-xs font-medium tracking-[0.2em] text-white uppercase transition-all hover:border-sky-400/70 hover:bg-sky-500/15"
            >
              <span>BOOK EXPERIENCE</span>
              <span className="text-sky-400 transition-transform group-hover:translate-x-1">→</span>
            </button>
          </div>
        </div>

        {/* Right Image Card */}
        <div className="lg:col-span-6">
          <div className="group relative overflow-hidden border border-white/10 bg-[#0b1220] shadow-[0_0_55px_rgba(46,163,242,0.22)]">
            <img
              src="/images/concept-sky.jpg"
              alt="SomaSky dining experience"
              className="h-[380px] sm:h-[440px] w-full object-cover object-top origin-top scale-[1.22] transition-transform duration-700 group-hover:scale-[1.26]"
            />
          </div>
        </div>
      </div>
      {bookingOpen && (
        <SessionBookingModal
          session={ALL_SKY_SESSIONS[0]}
          bookedDates={[]}
          onConfirmDate={() => {}}
          onClose={() => setBookingOpen(false)}
          allowSlotSelection
        />
      )}
    </section>
  );
}
