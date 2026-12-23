"use client";

import { useState } from "react";
import { SessionBookingModal, ALL_SKY_SESSIONS } from "@/src/components/SessionBookingModal";

export function HeroSection() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#04070d]">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="https://www.dinnerinthesky.com/manus-storage/Beirut_2_sunset_91c05690.jpeg"
        className="absolute inset-0 h-full w-full object-cover opacity-55"
      >
        <source
          src="/videos/hero.mp4"
          type="video/mp4"
        />
      </video>

      {/* Atmospheric Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#04070d]/70 via-[#04070d]/35 to-[#04070d]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(46,163,242,0.12)_0%,transparent_60%)]" />

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center mt-10">
        <div className="relative mb-6 flex flex-col items-center">
          <img
            src="/images/somasky-logo.png"
            alt="SomaSky"
            className="w-[300px] sm:w-[400px] md:w-[480px] h-auto drop-shadow-[0_12px_40px_rgba(0,0,0,0.85)]"
          />
        </div>

        <p className="mb-7 text-xs sm:text-sm font-normal tracking-[0.34em] text-white/90 uppercase">
          100FT ABOVE THE ORDINARY
        </p>

        <button
          type="button"
          onClick={() => setBookingOpen(true)}
          className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-black/35 backdrop-blur-sm px-8 py-3.5 text-[11px] font-medium tracking-[0.22em] text-white transition-all hover:border-sky-400/70 hover:bg-sky-500/15"
        >
          <span>BOOK NOW</span>
          <span className="text-sky-400 transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>
      </div>

      {/* Bottom Discover Indicator */}
      <a
        href="#gift"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-3 text-white/55 hover:text-white/90 transition-colors"
      >
        <span className="text-[10px] tracking-[0.35em] uppercase">DISCOVER</span>
        <span className="h-8 w-px bg-gradient-to-b from-white/100to-transparent" />
      </a>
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
