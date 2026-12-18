"use client";

import { useState } from "react";
import { SparklesBackground } from "@/src/components/SparklesBackground";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0b131e] text-white">
      <SparklesBackground />
      <Navbar />

      <main className="relative z-10 pt-32 pb-24 px-5 lg:px-10">
        <div className="mx-auto max-w-4xl space-y-12">
          {/* Header */}
          <div className="space-y-3">
            <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
              CONTACT US
            </span>
            <h1 className="text-4xl sm:text-5xl font-light text-white">
              Book, inquire, or <span className="text-[#2ea3f2]">say hello.</span>
            </h1>
            <p className="text-sm sm:text-base text-white/65 leading-relaxed">
              Reach out for reservations, custom packages, or private event availability.
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="border border-white/10 bg-[#0d1726]/70 p-7 sm:p-10 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <input
                type="text"
                required
                placeholder="Your name"
                className="w-full border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-sky-400 focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder="Your email"
                className="w-full border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-sky-400 focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Your phone number"
                className="w-full border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-sky-400 focus:outline-none"
              />
              <select className="w-full border border-white/15 bg-[#0b131e] px-4 py-3 text-sm text-white focus:border-sky-400 focus:outline-none">
                <option value="Lunch">Lunch</option>
                <option value="High Tea">High Tea</option>
                <option value="Sunset Dinner">Sunset Dinner</option>
              </select>
            </div>

            <textarea
              rows={4}
              required
              placeholder="Your message"
              className="w-full border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-sky-400 focus:outline-none"
            />

            <div className="flex items-center gap-4">
              <button
                type="submit"
                className="sky-btn-glow inline-flex items-center gap-2 bg-gradient-to-r from-[#2896e8] to-[#38bdf8] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-all hover:brightness-110"
              >
                <span>SEND MESSAGE</span>
                <span>→</span>
              </button>
              {submitted && (
                <span className="text-sm text-sky-400">
                  Thank you! Our team will get back to you shortly.
                </span>
              )}
            </div>
          </form>

          {/* Launch Pad Info Card */}
          <div className="border border-white/10 bg-[#0d1726]/65 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="space-y-1.5">
              <span className="text-[10px] font-semibold tracking-[0.28em] text-sky-400 uppercase">
                LOCATION &amp; CONTACT
              </span>
              <h2 className="text-xl font-medium text-white">SomaSky Launch Pad</h2>
              <p className="text-sm text-white/60">
                Soma Vine Village, Gangapur Dam, Nashik, Maharashtra 422222
              </p>
              <p className="text-sm text-white/60">
                <a href="tel:+919168782828" className="hover:text-[#2ea3f2] transition-colors">
                  +91 91687 82828
                </a>{" "}
                · Daily · 11:00 AM – 10:00 PM
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=Soma+Vine+Village+Nashik"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 border border-white/25 bg-white/5 px-6 py-3 text-xs font-medium tracking-[0.16em] text-white uppercase hover:border-sky-400/70 hover:bg-sky-500/15 transition-all"
            >
              Get Directions ↗
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
