"use client";

import { useState } from "react";
import { SparklesBackground } from "@/src/components/SparklesBackground";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";
import { SessionBookingModal, type SkySession } from "@/src/components/SessionBookingModal";

const FILTERS = ["All Sessions", "Lunch", "High Tea", "Dinner"] as const;

const SESSIONS = [
  {
    id: "Session 1",
    name: "Lunch",
    category: "Lunch",
    time: "2:00 PM – 3:00 PM",
    price: "₹2,499/-",
    meta: "45 Mins · 3-Course",
  },
  {
    id: "Session 2",
    name: "High Tea 1",
    category: "High Tea",
    time: "4:00 PM – 5:00 PM",
    price: "₹1,999/-",
    meta: "45 Mins · 3-Course Snack",
  },
  {
    id: "Session 3",
    name: "Golden Hour High Tea",
    category: "High Tea",
    time: "5:30 PM – 6:30 PM",
    price: "₹2,499/-",
    meta: "45 Mins · Golden Hour 3-Course",
  },
  {
    id: "Session 4",
    name: "Dinner 1",
    category: "Dinner",
    time: "7:30 PM – 8:30 PM",
    price: "₹2,499/-",
    meta: "45 Mins · Sunset 3-Course",
  },
  {
    id: "Session 5",
    name: "Dinner 2",
    category: "Dinner",
    time: "9:00 PM – 10:00 PM",
    price: "₹2,499/-",
    meta: "45 Mins · 3-Course",
  },
];

export default function SkyDinnerPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All Sessions");
  const [activeSession, setActiveSession] = useState<SkySession | null>(null);
  const [bookedBySession, setBookedBySession] = useState<Record<string, string[]>>({});

  const visible =
    filter === "All Sessions"
      ? SESSIONS
      : SESSIONS.filter((s) => s.category === filter);

  return (
    <div className="relative min-h-screen bg-[#0b131e] text-white">
      <SparklesBackground />
      <Navbar />

      <main className="relative z-10 pt-32 pb-24 px-5 lg:px-10">
        <div className="mx-auto max-w-5xl space-y-16">
          {/* Header */}
          <div className="space-y-3">
            <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
              PRICING &amp; SESSIONS
            </span>
            <h1 className="text-4xl sm:text-5xl font-light text-white">
              Session Schedule <span className="text-[#2ea3f2]">&amp; Pricing</span>
            </h1>
            <p className="text-sm sm:text-base text-white/65">
              Select your preferred sky-dining time slot. All prices are in Indian Rupees (INR).
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-3">
            {FILTERS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-5 py-2 text-xs font-medium tracking-[0.14em] uppercase border transition-all ${filter === tab
                    ? "border-sky-400 bg-[#2ea3f2] text-white shadow-[0_0_20px_rgba(46,163,242,0.4)]"
                    : "border-white/15 bg-white/[0.03] text-white/75 hover:border-white/35 hover:text-white"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Sessions List */}
          <div className="space-y-3">
            {visible.map((s) => (
              <div
                key={s.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10 bg-[#0d1726]/70 px-6 py-5 hover:border-sky-400/40 transition-colors"
              >
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-sky-400 uppercase">
                    {s.id}
                  </span>
                  <h2 className="text-lg font-medium text-white">{s.name}</h2>
                </div>

                <div className="text-sm text-white/70">{s.time}</div>

                <div className="flex items-center justify-between sm:justify-end gap-6">
                  <div className="text-right">
                    <div className="text-lg font-semibold text-[#2ea3f2]">
                      {s.price} <span className="text-xs font-normal text-sky-300/80">+ taxes</span>
                    </div>
                    <div className="text-[11px] text-white/45">{s.meta}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSession(s)}
                    className="sky-btn-glow bg-gradient-to-r from-[#2896e8] to-[#38bdf8] px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-white uppercase hover:brightness-110"
                  >
                    BOOK NOW →
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Timing-wise Seasonal Menu */}
          <div className="space-y-8 border-t border-sky-400/10 pt-16">
            <div className="text-center space-y-2">
              <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
                SKY DINING MENU
              </span>
              <h2 className="text-3xl sm:text-4xl font-light text-white">
                Timing-wise <span className="text-[#2ea3f2]">seasonal menu</span>
              </h2>
              <p className="text-sm text-white/60">
                Crafted daily for Lunch, High Tea, and Dinner sessions—plated fresh at 100 feet.
              </p>
            </div>

            <div className="space-y-5">
              {SESSIONS.map((s) => (
                <div
                  key={`menu-${s.id}`}
                  className="border border-white/10 bg-[#0d1726]/65 p-6 sm:p-7"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-medium text-white">{s.name}</h3>
                      <p className="text-xs text-white/55 mt-0.5">
                        {s.price} + 18% Tax · {s.meta}
                      </p>
                    </div>
                    <span className="inline-block self-start sm:self-auto border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-medium text-sky-300">
                      {s.time}
                    </span>
                  </div>

                  <div className="border-t border-white/10 my-4" />

                  <div className="space-y-2.5">
                    <span className="block text-[10px] font-semibold tracking-[0.26em] text-sky-400 uppercase">
                      CURATED MENU
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-white/75">
                      <div className="border border-white/10 bg-white/[0.02] px-3.5 py-2.5">
                        <span className="text-sky-400 font-medium">Starter:</span> Vineyard Herb
                        Bruschetta &amp; Spiced Paneer / Chicken Skewers
                      </div>
                      <div className="border border-white/10 bg-white/[0.02] px-3.5 py-2.5">
                        <span className="text-sky-400 font-medium">Main:</span> Chef&apos;s
                        Seasonal Risotto / Herb-Grilled Medallions
                      </div>
                      <div className="border border-white/10 bg-white/[0.02] px-3.5 py-2.5">
                        <span className="text-sky-400 font-medium">Dessert:</span> Warm
                        Chocolate Fondant &amp; Berry Compote
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {activeSession && (
        <SessionBookingModal
          session={activeSession}
          bookedDates={bookedBySession[activeSession.id] ?? []}
          onConfirmDate={(dateStr) =>
            setBookedBySession((prev) => ({
              ...prev,
              [activeSession.id]: [...(prev[activeSession.id] ?? []), dateStr],
            }))
          }
          onClose={() => setActiveSession(null)}
        />
      )}
    </div>
  );
}
