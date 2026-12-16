import Link from "next/link";

const OCCASIONS = [
  {
    title: "Pre Wedding Shoot",
    desc: "Golden-hour portraits and cinematic framing high above the vineyards and Gangapur Dam backwaters.",
    image: "/images/packages/pkg-1.jpg",
  },
  {
    title: "Corporate and Private Events",
    image: "/images/packages/pkg-2.jpg",
  },
  {
    title: "Birthdays",
    image: "/images/packages/pkg-3.jpg",
  },
  {
    title: "Anniversary",
    image: "/images/packages/pkg-4.jpg",
  },
  {
    title: "Special Occasions",
    image: "/images/packages/pkg-5.jpg",
  },
];

export function EventsOccasionsSection() {
  return (
    <section className="relative z-10 py-24 px-5 lg:px-10 bg-transparent border-t border-sky-400/10">
      <div className="mx-auto max-w-[1380px] space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
              THE EXPERIENCE
            </span>
            <h2 className="text-3xl sm:text-4xl font-light text-white">
              Events &amp; occasions{" "}
              <span className="text-[#2ea3f2]">above the ordinary.</span>
            </h2>
          </div>

          <Link
            href="/packages"
            className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase hover:border-sky-400/60 hover:text-sky-300 transition-colors"
          >
            <span>ALL PACKAGES</span>
            <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {OCCASIONS.map((item, idx) => (
            <Link
              key={item.title}
              href="/packages"
              className={`group relative overflow-hidden border border-white/10 bg-[#0d1726]/70 ${
                idx === 0 ? "lg:col-span-2 h-[340px]" : "lg:col-span-1 h-[340px]"
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 space-y-1">
                <h3 className="text-lg font-medium text-white">{item.title}</h3>
                {item.desc && (
                  <p className="text-xs text-white/70 leading-relaxed line-clamp-2">{item.desc}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
