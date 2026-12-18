import Link from "next/link";

export function HeroSection() {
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
        <div className="relative mb-6 flex flex-col items-center gap-3">
          <img
            src="/images/somasky-logo.png"
            alt="SomaSky"
            className="w-[300px] sm:w-[400px] md:w-[480px] h-auto drop-shadow-[0_12px_40px_rgba(0,0,0,0.85)]"
          />
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-white/30" aria-hidden="true" />
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] text-white/75 uppercase">
                POWERED BY
              </span>
              <span className="h-px w-6 bg-white/30" aria-hidden="true" />
            </div>
            <img
              src="/zonker.PNG"
              alt="Zonkers Adventure Park"
              className="w-[140px] sm:w-[170px] md:w-[190px] h-auto object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.9)]"
            />
          </div>
        </div>

        <p className="mb-7 text-xs sm:text-sm font-normal tracking-[0.34em] text-white/90 uppercase">
          50M ABOVE THE ORDINARY
        </p>

        <Link
          href="#locations"
          className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-black/35 backdrop-blur-sm px-8 py-3.5 text-[11px] font-medium tracking-[0.22em] text-white transition-all hover:border-sky-400/70 hover:bg-sky-500/15"
        >
          <span>BOOK NOW</span>
          <span className="text-sky-400 transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>

      {/* Bottom Discover Indicator */}
      <a
        href="#gift"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-3 text-white/55 hover:text-white/90 transition-colors"
      >
        <span className="text-[10px] tracking-[0.35em] uppercase">DISCOVER</span>
        <span className="h-8 w-px bg-gradient-to-b from-white/50 to-transparent" />
      </a>
    </section>
  );
}
