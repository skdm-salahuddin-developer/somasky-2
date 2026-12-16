"use client";

import { useState } from "react";
import { SparklesBackground } from "@/src/components/SparklesBackground";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";

export default function ReschedulePage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0b131e] text-white">
      <SparklesBackground />
      <Navbar />

      <main className="relative z-10 pt-32 pb-24 px-5 lg:px-10">
        <div className="mx-auto max-w-3xl space-y-10">
          <div className="space-y-3">
            <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
              RESCHEDULE REQUEST
            </span>
            <h1 className="text-4xl sm:text-5xl font-light text-white">
              Need to change your <span className="text-[#2ea3f2]">booking date?</span>
            </h1>
            <p className="text-sm sm:text-base text-white/65 leading-relaxed">
              Submit your booking reference and preferred new date—our concierge will confirm
              within 24 hours.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="border border-white/10 bg-[#0d1726]/70 p-7 sm:p-10 space-y-5"
          >
            <input
              type="text"
              required
              placeholder="Booking reference (e.g. CV-2048)"
              className="w-full border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-sky-400 focus:outline-none"
            />
            <input
              type="email"
              required
              placeholder="Email used for booking"
              className="w-full border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-sky-400 focus:outline-none"
            />
            <input
              type="date"
              required
              className="w-full border border-white/15 bg-[#0b131e] px-4 py-3 text-sm text-white focus:border-sky-400 focus:outline-none"
            />
            <textarea
              rows={4}
              placeholder="Reason or additional notes"
              className="w-full border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-sky-400 focus:outline-none"
            />

            <div className="flex items-center gap-4">
              <button
                type="submit"
                className="sky-btn-glow inline-flex items-center gap-2 bg-gradient-to-r from-[#2896e8] to-[#38bdf8] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-all hover:brightness-110"
              >
                <span>SUBMIT RESCHEDULE REQUEST</span>
                <span>→</span>
              </button>
              {submitted && (
                <span className="text-sm text-sky-400">
                  Request received! Our concierge will confirm within 24 hours.
                </span>
              )}
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
