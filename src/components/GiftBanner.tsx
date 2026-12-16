import Link from "next/link";

export function GiftBanner() {
  return (
    <section id="gift" className="relative z-10 py-16 px-5 lg:px-10">
      <div className="mx-auto max-w-[1380px]">
        <div className="relative overflow-hidden border border-white/10 bg-[#0d1726]/85 px-8 py-11 sm:px-14 sm:py-14 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
          {/* Subtle concentric rings on the right */}
          <div className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 h-56 w-56 rounded-full border border-white/[0.04]" />
          <div className="pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 h-40 w-40 rounded-full border border-white/[0.04]" />
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-start sm:items-center gap-5">
              {/* Glowing Gift Icon Box */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-sky-400/25 bg-sky-500/10 shadow-[0_0_24px_rgba(46,163,242,0.22)]">
                <svg
                  className="h-5 w-5 text-sky-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <rect x="3" y="8" width="18" height="4" rx="1" />
                  <path d="M12 8v13" />
                  <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
                  <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
                </svg>
              </div>

              <div className="max-w-xl">
                <span className="inline-flex items-center gap-1.5 mb-1.5 text-[10px] font-semibold tracking-[0.28em] text-sky-400 uppercase">
                  <span>✦</span>
                  <span>GIFT IDEA</span>
                </span>
                <h2 className="text-2xl sm:text-[28px] font-semibold tracking-wide text-white mb-2">
                  Gift an experience above the clouds
                </h2>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                  The Dinner in the Sky gift card – the perfect present for unforgettable moments
                  50 metres up.
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <Link
                href="#locations"
                className="sky-btn-glow inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#2896e8] to-[#38bdf8] px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-white uppercase transition-all hover:brightness-110"
              >
                <span>BUY A GIFT CARD</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
