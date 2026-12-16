"use client";

import { useState } from "react";

const ALL_LOCATIONS = [
  { city: "Lisbon", country: "Portugal", flag: "https://flagcdn.com/w80/pt.png", bookable: true },
  { city: "Nassau", country: "Bahamas", flag: "https://flagcdn.com/w80/bs.png", bookable: true },
  { city: "Köln", country: "Germany", flag: "https://flagcdn.com/w80/de.png", bookable: true },
  { city: "Hamburg", country: "Germany", flag: "https://flagcdn.com/w80/de.png", bookable: true },
  { city: "Düsseldorf", country: "Germany", flag: "https://flagcdn.com/w80/de.png", bookable: true },
  { city: "Dubai", country: "United Arab Emirates", flag: "https://flagcdn.com/w80/ae.png", bookable: false },
  { city: "Punta Cana", country: "Dominican Republic", flag: "https://flagcdn.com/w80/do.png", bookable: false },
  { city: "São Paulo", country: "Brazil", flag: "https://flagcdn.com/w80/br.png", bookable: false },
  { city: "Dubrovnik", country: "Croatia", flag: "https://flagcdn.com/w80/hr.png", bookable: false },
  { city: "Vollendam", country: "Netherlands", flag: "https://flagcdn.com/w80/nl.png", bookable: false },
  { city: "Sanya", country: "China", flag: "https://flagcdn.com/w80/cn.png", bookable: false },
  { city: "Macau", country: "China", flag: "https://flagcdn.com/w80/cn.png", bookable: false },
];

export function LocationsSection() {
  const [query, setQuery] = useState("");

  const filtered = ALL_LOCATIONS.filter(
    (loc) =>
      loc.city.toLowerCase().includes(query.toLowerCase()) ||
      loc.country.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section id="locations" className="relative z-10 py-24 px-6 border-t border-sky-400/10">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="text-center space-y-4">
          <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
            WORLDWIDE
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white">
            Discover all locations
          </h2>

          {/* Search Bar */}
          <div className="mx-auto max-w-sm pt-2">
            <div className="relative">
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search city or country..."
                className="w-full rounded-full border border-white/15 bg-white/[0.04] pl-11 pr-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-sky-400/60 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* 4-Column Location Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
          {filtered.map((loc) => (
            <div
              key={loc.city}
              className={`relative flex flex-col items-center justify-center border p-6 text-center transition-all ${
                loc.bookable
                  ? "border-sky-400/40 bg-[#0d1929]/80 shadow-[0_0_24px_rgba(46,163,242,0.12)]"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            >
              {loc.bookable && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-[#2ea3f2] px-3 py-0.5 text-[9px] font-bold tracking-[0.18em] text-white uppercase">
                  BOOK NOW
                </span>
              )}

              <img
                src={loc.flag}
                alt={loc.country}
                className="h-7 w-10 rounded object-cover border border-white/15 mb-3"
              />
              <h3
                className={`text-base font-medium ${
                  loc.bookable ? "text-[#2ea3f2]" : "text-white"
                }`}
              >
                {loc.city}
              </h3>
              <p className="text-xs text-white/50 mt-0.5">{loc.country}</p>

              {loc.bookable && (
                <a
                  href="#cta"
                  className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#2ea3f2] uppercase hover:text-sky-300"
                >
                  <span>RESERVE</span>
                  <span>→</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
