"use client";

import { useState } from "react";
import { SparklesBackground } from "@/src/components/SparklesBackground";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";

const CATEGORIES = [
  "ALL",
  "Sky Dining",
  "Bungee Jumping",
  "Reverse Bungee Jumping",
  "Inflatable Water Park",
] as const;

const GALLERY_ITEMS = [
  {
    src: "/images/gallery/gallery-1.jpg",
    category: "Bungee Jumping",
    alt: "150ft Bungee Jump over vineyards at sunset",
  },
  {
    src: "/images/gallery/gallery-2.jpg",
    category: "Reverse Bungee Jumping",
    alt: "Reverse Bungee launch between twin towers",
  },
  {
    src: "/images/gallery/gallery-3.jpg",
    category: "Bungee Jumping",
    alt: "Bungee Jumping freefall above Soma Vine Village",
  },
  {
    src: "/images/gallery/gallery-4.jpg",
    category: "Reverse Bungee Jumping",
    alt: "Reverse Bungee  at golden hour",
  },
  {
    src: "/images/activities/inflatable-water-park.jpg",
    category: "Inflatable Water Park",
    alt: "Giant Inflatable Water Park aerial view",
  },
  {
    src: "/images/gallery/gallery-6.jpg",
    category: "Sky Dining",
    alt: "Full 22-seat Sky Dining table above the water",
  },
  {
    src: "/images/gallery/gallery-7.jpg",
    category: "Sky Dining",
    alt: "Chef plating gourmet course in the sky",
  },
  {
    src: "/images/gallery/gallery-8.jpg",
    category: "Sky Dining",
    alt: "Family dining 100 feet above the coast",
  },
  {
    src: "/images/gallery/gallery-9.jpg",
    category: "Sky Dining",
    alt: "Evening Sky Dining with city lights",
  },
  {
    src: "/images/gallery/gallery-10.jpg",
    category: "Sky Dining",
    alt: "Friends toasting around the sky table",
  },
  {
    src: "/images/gallery/gallery-11.jpg",
    category: "Sky Dining",
    alt: "Sunset celebration in the sky",
  },
  {
    src: "/images/gallery/gallery-12.jpg",
    category: "Sky Dining",
    alt: "Selfies 100 feet up",
  },
  {
    src: "/images/gallery/gallery-13.jpg",
    category: "Sky Dining",
    alt: "Golden hour group toast above the bay",
  },
];

export default function GalleryPage() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("ALL");

  const filtered =
    active === "ALL"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === active);

  return (
    <div className="relative min-h-screen bg-[#0b131e] text-white">
      <SparklesBackground />
      <Navbar />

      <main className="relative z-10 pt-32 pb-24 px-5 lg:px-10">
        <div className="mx-auto max-w-[1380px] space-y-12">
          {/* Header */}
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
              GALLERY
            </span>
            <h1 className="text-4xl sm:text-5xl font-light text-white">
              Happy moments <span className="text-[#2ea3f2]">in the sky.</span>
            </h1>
            <p className="text-sm sm:text-base text-white/65 leading-relaxed">
              Real guests celebrating Sky Dining, Bungee Jumping, and Reverse Bungee adventures.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={`px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase border transition-all ${active === cat
                  ? "border-sky-400 bg-[#2ea3f2] text-white shadow-[0_0_20px_rgba(46,163,242,0.4)]"
                  : "border-white/15 bg-white/[0.03] text-white/75 hover:border-white/35 hover:text-white"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 4-Column Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((item, idx) => (
              <div
                key={`${item.alt}-${idx}`}
                className="group relative overflow-hidden border border-white/10 bg-[#0d1726]/70"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-60 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-[11px] font-medium tracking-[0.18em] text-sky-300 uppercase">
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
