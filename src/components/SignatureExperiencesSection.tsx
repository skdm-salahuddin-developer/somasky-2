import Link from "next/link";

const EXPERIENCES = [
  {
    eyebrow: "01 · 100 FT ABOVE THE VINEYARDS",
    title: "Sky Dinner",
    price: "₹2,499",
    desc: "Savor a curated multi-course tasting menu suspended above the shoreline of Gangapur Dam backwaters with panoramic sunset views.",
    tags: ["60 Min Session", "3-Course Menu", "22 Seats"],
    cta: "EXPLORE SKY DINNER",
    href: "/activities/sky-dinner",
    image: "/images/activities/sky-dinner.jpg",
  },
  {
    eyebrow: "02 · 150 FT FREEFALL",
    title: "Bungee Jumping",
    price: "₹1,999",
    desc: "Take the ultimate 150-foot freefall leap from our custom platform overlooking lush vineyard views and Gangapur Dam backwaters.",
    tags: ["150 ft Leap", "International Safety", "All-Day Slots"],
    cta: "EXPLORE BUNGEE JUMPING",
    href: "/activities/bungee-jumping",
    image: "/images/activities/bungee-jumping.jpg",
  },
  {
    eyebrow: "03 · 100 FT SKYWARD CATAPULT",
    title: "Reverse Bungee",
    price: "₹1,499",
    desc: "Rocket 100 feet skyward inside our twin-tower slingshot capsule with a friend above Soma's scenic valley.",
    tags: ["100 ft Launch", "Dual-Rider Capsule", "All-Day Slots"],
    cta: "EXPLORE REVERSE BUNGEE",
    href: "/activities/reverse-bungee",
    image: "/images/activities/reverse-bungee.jpg",
  },
  {
    eyebrow: "04 · ALL-DAY FAMILY SPLASH",
    title: "Inflatable Water Park",
    price: "₹599",
    desc: "Splash, slide, and conquer giant floating obstacle courses and multi-lane water slides for ages 6 and above.",
    tags: ["10 AM – 6 PM", "Ages 6 & Above", "Lifeguard Supervised"],
    cta: "EXPLORE WATER PARK",
    href: "/activities/inflatable-water-park",
    image: "/images/activities/inflatable-water-park.jpg",
  },
];

export function SignatureExperiencesSection() {
  return (
    <section className="relative z-10 py-24 px-5 lg:px-10 bg-transparent border-t border-sky-400/10">
      <div className="mx-auto max-w-[1380px] space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
            SOMA VINE VILLAGE · SIGNATURE EXPERIENCES
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white">
            Unforgettable Moments,{" "}
            <span className="text-[#2ea3f2]">Suspended in Pure Magic</span>
          </h2>
          <p className="text-sm sm:text-base text-white/60 leading-relaxed">
            From suspended fine dining to adrenaline-pumping leaps over the vineyards and Gangapur
            Dam backwaters.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.title}
              className="group relative overflow-hidden border border-white/10 bg-[#0d1726]/75 transition-all hover:border-sky-400/50"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1726] via-[#0d1726]/40 to-transparent" />
              </div>

              <div className="p-7 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] font-semibold tracking-[0.26em] text-sky-400 uppercase">
                    {exp.eyebrow}
                  </span>
                  <span className="border border-sky-400/35 bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300">
                    {exp.price}
                  </span>
                </div>

                <h3 className="text-2xl font-medium text-white">{exp.title}</h3>
                <p className="text-sm text-white/65 leading-relaxed">{exp.desc}</p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/15 bg-white/[0.03] px-3 py-1 text-[11px] text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href={exp.href}
                    className="sky-btn-glow inline-flex items-center gap-2 bg-gradient-to-r from-[#2896e8] to-[#38bdf8] px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-white uppercase hover:brightness-110"
                  >
                    <span>{exp.cta}</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
