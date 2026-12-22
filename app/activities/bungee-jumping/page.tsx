import Link from "next/link";
import { SparklesBackground } from "@/src/components/SparklesBackground";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";

const FEATURES = [
  {
    title: "150ft Freefall",
    desc: "Leap from our custom-engineered platform overlooking lush vineyard views and the serene backwaters of Gangapur Dam.",
  },
  {
    title: "International Safety",
    desc: "Certified European cords, dual-harness redundancy, and trained jump masters.",
  },
  {
    title: "GoPro & Drone",
    desc: "Optional multi-angle action footage so you can relive the leap forever.",
  },
];

export default function BungeeJumpingPage() {
  return (
    <div className="relative min-h-screen bg-[#0b131e] text-white">
      <SparklesBackground />
      <Navbar />

      <main className="relative z-10 pt-32 pb-24 px-5 lg:px-10">
        <div className="mx-auto max-w-[1380px] space-y-16">
          {/* Header */}
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
              ACTIVITIES · BUNGEE JUMPING
            </span>
            <h1 className="text-4xl sm:text-5xl font-light text-white">
              Take the <span className="text-[#2ea3f2]">ultimate leap.</span>
            </h1>
            <p className="text-sm sm:text-base text-white/65 leading-relaxed">
              Experience pure adrenaline suspended above Soma&apos;s scenic vineyard views and the
              backwater view of Gangapur Dam.
            </p>
          </div>

          {/* 3 Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="border border-white/10 bg-[#0d1726]/65 p-7 space-y-2.5"
              >
                <h2 className="text-lg font-medium text-[#2ea3f2]">{f.title}</h2>
                <p className="text-sm text-white/65 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Jump Slots & Pricing */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-t border-sky-400/10 pt-14">
            <div className="lg:col-span-6 overflow-hidden border border-white/10 shadow-[0_0_45px_rgba(46,163,242,0.18)]">
              <img
                src="/images/activities/bungee-jumping.jpg"
                alt="Bungee Jumping at Soma Sky"
                className="h-[340px] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block text-[11px] font-semibold tracking-[0.28em] text-sky-400 uppercase">
                JUMP SLOTS &amp; PRICING
              </span>
              <h2 className="text-3xl font-light text-white">Choose your jump window</h2>

              <div className="flex items-center justify-between border border-white/10 bg-[#0d1726]/70 p-6">
                <div>
                  <h3 className="text-base font-medium text-white">Bungee Jumping Session</h3>
                  <p className="text-xs text-white/55 mt-1">
                    11:00 AM – 2:00 PM · 20 mins (Incl. Harness &amp; Safety)
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-xl font-semibold text-[#2ea3f2]">₹1,999/-</div>
                  <div className="text-[11px] text-white/50">+ taxes</div>
                </div>
              </div>

              <Link
                href="/contact"
                className="sky-btn-glow inline-flex items-center gap-2 bg-gradient-to-r from-[#2896e8] to-[#38bdf8] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase hover:brightness-110"
              >
                <span>BOOK BUNGEE JUMP</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
