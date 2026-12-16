import Link from "next/link";

const MOMENTS = [
  {
    title: "Golden hour group toast",
    image: "https://www.dinnerinthesky.com/manus-storage/Beirut_2_sunset_91c05690.jpeg",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    title: "Selfies 100 feet up",
    image: "https://www.dinnerinthesky.com/manus-storage/waterloo_c3eee3e9.jpg",
    span: "",
  },
  {
    title: "Couples dining above the coast",
    image: "https://www.dinnerinthesky.com/manus-storage/food3_1508e6f6.jpg",
    span: "lg:row-span-2",
  },
  {
    title: "Birthday sparklers in the sky",
    image: "https://www.dinnerinthesky.com/manus-storage/DITS_food-10Large_7849ad10.jpeg",
    span: "",
  },
  {
    title: "Private & corporate sky tables",
    image: "https://www.dinnerinthesky.com/manus-storage/alden_f659d0a2.jpg",
    span: "lg:col-span-2",
  },
  {
    title: "Panoramic coastal dinner",
    image: "https://www.dinnerinthesky.com/manus-storage/mallorca_008114f1.jpg",
    span: "lg:col-span-2",
  },
  {
    title: "100 ft Bungee Jump",
    image: "https://www.dinnerinthesky.com/manus-storage/DITS_food-23Large_57506bd6.jpeg",
    span: "",
  },
  {
    title: "Reverse Bungee Catapult",
    image: "https://www.dinnerinthesky.com/manus-storage/food30_2975a56e.jpg",
    span: "",
  },
  {
    title: "Giant Inflatable Water Park",
    image: "https://www.dinnerinthesky.com/manus-storage/brussels_1bde0cd9.jpg",
    span: "lg:col-span-2",
  },
];

export function HappyMomentsSection() {
  return (
    <section className="relative z-10 py-24 px-5 lg:px-10 bg-transparent border-t border-sky-400/10">
      <div className="mx-auto max-w-[1380px] space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
              GUEST GALLERY
            </span>
            <h2 className="text-3xl sm:text-4xl font-light text-white">
              Happy moments{" "}
              <span className="text-[#2ea3f2]">around the sky table.</span>
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase hover:border-sky-400/60 hover:text-sky-300 transition-colors"
          >
            <span>FULL GALLERY</span>
            <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[190px] gap-4">
          {MOMENTS.map((m) => (
            <Link
              key={m.title}
              href="/gallery"
              className={`group relative overflow-hidden border border-white/10 bg-[#0d1726]/70 h-[220px] lg:h-full ${m.span}`}
            >
              <img
                src={m.image}
                alt={m.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-sm font-medium text-white">{m.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
