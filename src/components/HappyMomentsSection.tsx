import Link from "next/link";

const MOMENTS = [
  {
    title: "Golden hour group toast",
    image: "/images/gallery/gallery-13.jpg",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    title: "Selfies 100 feet up",
    image: "/images/gallery/gallery-12.jpg",
    span: "",
  },
  {
    title: "Couples dining above the coast",
    image: "/images/packages/pkg-4.jpg",
    span: "lg:row-span-2",
  },
  {
    title: "Birthday sparklers in the sky",
    image: "/images/packages/pkg-3.jpg",
    span: "",
  },
  {
    title: "Private & corporate sky tables",
    image: "/images/packages/pkg-2.jpg",
    span: "lg:col-span-2",
  },
  {
    title: "Panoramic Gangapur Dam view dinner",
    image: "/images/activities/sky-dinner.jpg",
    span: "lg:col-span-2",
  },
  {
    title: "160 ft Bungee Jump",
    image: "/images/activities/bungee-jumping.jpg",
    span: "",
  },
  {
    title: "Reverse Bungee",
    image: "/images/activities/reverse-bungee.jpg",
    span: "",
  },
  {
    title: "Giant Inflatable Water Park",
    image: "/images/activities/inflatable-water-park.jpg",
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
