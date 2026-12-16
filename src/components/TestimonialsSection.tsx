const TESTIMONIALS = [
  {
    quote:
      '"An evening I will never forget. The view, the food, the atmosphere – everything was perfectly orchestrated. You feel like you\'re in another world."',
    initial: "M",
    name: "Maria S.",
    city: "Wien",
  },
  {
    quote:
      '"I gave my wife this experience for our anniversary. Her eyes when we were lifted up – priceless. Absolutely recommended."',
    initial: "T",
    name: "Thomas K.",
    city: "München",
  },
  {
    quote:
      '"We have visited many special restaurants, but Dinner in the Sky is in a completely different league. The combination of adrenaline and pleasure is unique."',
    initial: "A",
    name: "Anna & Peter",
    city: "Zürich",
  },
];

const STATS = [
  { value: "70+", label: "Locations", sub: "worldwide" },
  { value: "60+", label: "Countries", sub: "across 5 continents" },
  { value: "5000+", label: "Events", sub: "since 2006" },
  { value: "22", label: "Seats", sub: "per experience" },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative z-10 py-24 px-5 lg:px-10 bg-transparent border-t border-sky-400/10">
      <div className="mx-auto max-w-[1380px] space-y-24">
        {/* Testimonials */}
        <div>
          <div className="text-center space-y-2.5 mb-12">
            <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
              TESTIMONIALS
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white">
              What Our Guests Say
            </h2>
            <p className="text-sm text-white/50">Unforgettable Experiences</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between border border-white/10 bg-[#0d1726]/55 p-7"
              >
                <p className="text-sm italic text-white/80 leading-relaxed mb-7">
                  {t.quote}
                </p>

                <div className="flex items-center gap-3.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-500/15 border border-sky-400/25 text-xs font-medium text-sky-300">
                    {t.initial}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-white/45">{t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* In Numbers */}
        <div>
          <div className="text-center space-y-2 mb-10">
            <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
              IN NUMBERS
            </span>
            <h3 className="text-2xl sm:text-3xl font-semibold text-white">
              Dinner in the Sky Worldwide
            </h3>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="border border-white/10 bg-[#0d1726]/55 py-8 px-6 text-center"
              >
                <div className="text-3xl sm:text-4xl font-semibold text-[#2ea3f2] mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-white">{stat.label}</div>
                <div className="text-xs text-white/45 mt-0.5">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
