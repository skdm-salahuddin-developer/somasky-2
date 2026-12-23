const COURSES = [
  { num: "01", title: "Amuse-Bouche", desc: "Welcome greeting from the chef" },
  { num: "02", title: "Starter", desc: "Seasonal & regional" },
  { num: "03", title: "Main Course", desc: "Premium cuts & fresh catch" },
  { num: "04", title: "Dessert", desc: "Sweet finale with a view" },
];

const FOOD_IMAGES = [
  { src: "https://www.dinnerinthesky.com/manus-storage/food3_1508e6f6.jpg", alt: "Amuse-Bouche" },
  { src: "https://www.dinnerinthesky.com/manus-storage/DITS_food-10Large_7849ad10.jpeg", alt: "Starter" },
  { src: "https://www.dinnerinthesky.com/manus-storage/DITS_food-23Large_57506bd6.jpeg", alt: "Main Course" },
  { src: "https://www.dinnerinthesky.com/manus-storage/food30_2975a56e.jpg", alt: "Dessert" },
];

export function CulinarySection() {
  return (
    <section id="culinary" className="relative z-10 py-32 px-5 lg:px-10 border-t border-sky-400/10">
      <div className="mx-auto max-w-[1380px] space-y-14">
        {/* Centered Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
            CULINARY
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white">
            Gourmet Cuisine <span className="text-[#2ea3f2]">in the Clouds</span>
          </h2>
          <p className="text-sm sm:text-base text-white/60 leading-relaxed">
            Our chefs create an exquisite multi-course menu right before your eyes with the
            finest seasonal ingredients – served 100meters above the earth.
          </p>
        </div>

        {/* 4 Food Photos Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FOOD_IMAGES.map((img) => (
            <div
              key={img.alt}
              className="group relative overflow-hidden border border-white/10 bg-[#080f1a]"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-64 sm:h-72 lg:h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          ))}
        </div>

        {/* 4 Course Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COURSES.map((course) => (
            <div
              key={course.num}
              className="border border-white/10 bg-white/[0.02] px-6 py-8 text-center transition-colors hover:border-sky-400/40"
            >
              <span className="block text-xs font-semibold tracking-[0.25em] text-[#2ea3f2] mb-2">
                {course.num}
              </span>
              <h3 className="text-base font-medium text-white mb-1">{course.title}</h3>
              <p className="text-xs text-white/55">{course.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
