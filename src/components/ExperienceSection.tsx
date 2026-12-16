"use client";

import { useState } from "react";

const WORLD_CARDS = [
  { src: "https://www.dinnerinthesky.com/manus-storage/alden_f659d0a2.jpg", location: "Alden Biesen" },
  { src: "https://www.dinnerinthesky.com/manus-storage/mallorca_008114f1.jpg", location: "Mallorca" },
  { src: "https://www.dinnerinthesky.com/manus-storage/brussels_1bde0cd9.jpg", location: "Brussels" },
];

const HIGHLIGHTS = [
  { value: "50m", label: "HEIGHT" },
  { value: "22", label: "SEATS" },
  { value: "60+", label: "CITIES" },
];

export function ExperienceSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + WORLD_CARDS.length) % WORLD_CARDS.length);
  const next = () => setActive((i) => (i + 1) % WORLD_CARDS.length);

  return (
    <section id="experience" className="relative z-10 py-24 px-6 border-t border-sky-400/10">
      <div className="mx-auto max-w-5xl space-y-24">
        {/* Our World Carousel */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
              GLOBAL EXPERIENCES
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white">
              Our <span className="text-[#2ea3f2]">World</span>
            </h2>
          </div>

          <div className="relative overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(46,163,242,0.18)]">
            <img
              src={WORLD_CARDS[active].src}
              alt={WORLD_CARDS[active].location}
              className="h-[340px] sm:h-[460px] w-full object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

            {/* Left / Right Arrows */}
            <button
              type="button"
              onClick={prev}
              aria-label="Previous location"
              className="absolute left-4 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 border border-white/15 text-white/80 hover:text-white hover:bg-black/75 transition-colors"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next location"
              className="absolute right-4 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 border border-white/15 text-white/80 hover:text-white hover:bg-black/75 transition-colors"
            >
              ›
            </button>

            {/* Bottom Caption + Pagination */}
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <span className="block text-[10px] font-semibold tracking-[0.28em] text-sky-400 uppercase mb-1">
                  LOCATION
                </span>
                <p className="text-2xl font-light text-white">{WORLD_CARDS[active].location}</p>
              </div>
              <div className="flex items-center gap-2">
                {WORLD_CARDS.map((card, idx) => (
                  <button
                    key={card.location}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={card.location}
                    className={`h-0.5 w-6 rounded-full transition-colors ${
                      idx === active ? "bg-sky-400" : "bg-white/30"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Centered The Experience Block */}
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
            THE EXPERIENCE
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight text-white">
            More than just a dinner.{" "}
            <span className="text-[#2ea3f2]">A moment for eternity.</span>
          </h2>
          <p className="text-sm sm:text-base text-white/60 leading-relaxed max-w-2xl mx-auto">
            360° panorama, gourmet cuisine at the highest level and maximum safety –
            TÜV-certified to EN13814. Over 5,000 events in more than 60 countries since 2006.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-4 max-w-xl mx-auto">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="border border-white/10 bg-white/[0.02] py-5 px-4 text-center"
              >
                <div className="text-2xl sm:text-3xl font-semibold text-[#2ea3f2] mb-1">
                  {item.value}
                </div>
                <div className="text-[10px] font-semibold tracking-[0.22em] text-white/55 uppercase">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
