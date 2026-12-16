import Link from "next/link";
import { SparklesBackground } from "@/src/components/SparklesBackground";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";

const PACKAGES = [
  {
    title: "Pre Wedding Shoot",
    price: "₹24,999",
    desc: "Exclusive venue access, golden-hour styling, and private hospitality suite high above the vineyards and Gangapur Dam backwaters.",
    image: "/images/packages/pkg-1.jpg",
  },
  {
    title: "Corporate and Private Events",
    price: "₹69,999",
    desc: "Full 22-seat table buyout, custom branding, AV setup, and dedicated event concierge.",
    image: "/images/packages/pkg-2.jpg",
  },
  {
    title: "Birthdays",
    price: "₹14,999",
    desc: "Celebration decor, sparkler cake service, and curated group menus in the sky.",
    image: "/images/packages/pkg-3.jpg",
  },
  {
    title: "Anniversary",
    price: "₹11,999",
    desc: "Intimate sunset seating, floral accents, and complimentary sparkling toast for two.",
    image: "/images/packages/pkg-4.jpg",
  },
  {
    title: "Special Occasions",
    price: "₹19,999",
    desc: "Bespoke celebrations tailored for proposals, reunions, and milestone moments.",
    image: "/images/packages/pkg-5.jpg",
  },
];

export default function PackagesPage() {
  return (
    <div className="relative min-h-screen bg-[#0b131e] text-white">
      <SparklesBackground />
      <Navbar />

      <main className="relative z-10 pt-32 pb-24 px-5 lg:px-10">
        <div className="mx-auto max-w-[1380px] space-y-14">
          {/* Page Header */}
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
              PACKAGES · ALL PACKAGES
            </span>
            <h1 className="text-4xl sm:text-5xl font-light text-white">
              Curated event <span className="text-[#2ea3f2]">packages.</span>
            </h1>
            <p className="text-sm sm:text-base text-white/65 leading-relaxed">
              Tailored sky-dining experiences designed for unforgettable milestones and private
              gatherings.
            </p>
          </div>

          {/* Packages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.title}
                className="group relative flex flex-col justify-between overflow-hidden border border-white/10 bg-[#0d1726]/70 transition-all hover:border-sky-400/50 hover:shadow-[0_0_35px_rgba(46,163,242,0.16)]"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1726] via-[#0d1726]/30 to-transparent" />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="text-xl font-medium text-white">{pkg.title}</h2>
                      <span className="shrink-0 border border-sky-400/35 bg-sky-500/15 px-3 py-1 text-xs font-semibold tracking-wider text-sky-300">
                        {pkg.price}
                      </span>
                    </div>
                    <p className="text-sm text-white/60 leading-relaxed">{pkg.desc}</p>
                  </div>

                  <Link
                    href="/#locations"
                    className="sky-btn-glow inline-flex w-full items-center justify-center gap-2 bg-gradient-to-r from-[#2896e8] to-[#38bdf8] px-5 py-3 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-all hover:brightness-110"
                  >
                    <span>Book Now</span>
                    <span>→</span>
                  </Link>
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
