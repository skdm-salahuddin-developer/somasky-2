"use client";

import { useState } from "react";
import { SessionBookingModal, ALL_SKY_SESSIONS } from "@/src/components/SessionBookingModal";

export function CtaSection() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <section
      id="cta"
      className="relative z-10 py-28 px-6 bg-transparent border-t border-sky-400/10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(46,163,242,0.14)_0%,transparent_65%)] pointer-events-none" />
      <div className="relative mx-auto max-w-3xl text-center space-y-6">
        <span className="inline-block text-[11px] font-semibold tracking-[0.3em] text-sky-400 uppercase">
          READY?
        </span>
        <h2 className="text-3xl sm:text-5xl font-light text-white leading-tight">
          Your dinner above the <span className="text-sky-400">Clouds</span>
        </h2>
        <p className="text-base text-white/65 max-w-xl mx-auto leading-relaxed">
          Secure one of the 22 exclusive seats and experience a dinner you will never forget.
        </p>
        <div className="pt-4">
          <button
            type="button"
            onClick={() => setBookingOpen(true)}
            className="sky-btn-glow inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#2896e8] to-[#38bdf8] px-9 py-4 text-xs font-semibold tracking-[0.2em] text-white uppercase transition-all hover:brightness-110"
          >
            <span>Book Now</span>
            <span>→</span>
          </button>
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
