import { SparklesBackground } from "@/src/components/SparklesBackground";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-[#0b131e] text-white">
      <SparklesBackground />
      <Navbar />

      <main className="relative z-10 pt-32 pb-24 px-5 lg:px-10">
        <div className="mx-auto max-w-[1380px] space-y-24">
          {/* Hero Intro */}
          <section className="text-center max-w-3xl mx-auto space-y-5">
            <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
              ABOUT SOMA SKY
            </span>
            <h1 className="text-4xl sm:text-5xl font-light leading-tight text-white">
              Where Vineyard Hospitality{" "}
              <span className="text-[#2ea3f2]">Meets Sky-High Adventure.</span>
            </h1>
            <p className="text-sm sm:text-base text-white/65 leading-relaxed">
              <strong className="text-white font-medium">Soma Sky</strong> is a signature
              collaboration between <strong className="text-white font-medium">Soma Vine Village</strong>{" "}
              and <strong className="text-white font-medium">Zonkers Adventure Park</strong>—bringing
              together Nashik&apos;s finest wine-country hospitality and high-adrenaline outdoor
              recreation on a single suspended platform.
            </p>
            <p className="text-sm sm:text-base text-white/60 leading-relaxed">
              Set 100 feet above the scenic Gangapur Dam backwaters, guests enjoy chef-curated
              Lunch, High Tea, and sunset Dinner menus crafted by Soma Vine Village&apos;s culinary
              team alongside the precision rigging, safety engineering, and adventurous spirit of
              Zonkers Adventure Park.
            </p>
          </section>

          {/* Featured Image + 3 Stats */}
          <section className="space-y-6">
            <div className="overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(46,163,242,0.18)]">
              <img
                src="https://www.dinnerinthesky.com/manus-storage/Beirut_2_sunset_91c05690.jpeg"
                alt="Soma Sky suspended dining"
                className="h-[340px] sm:h-[460px] w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="border border-white/10 bg-[#0d1726]/65 p-6 text-center">
                <div className="text-2xl sm:text-3xl font-semibold text-[#2ea3f2]">100 ft</div>
                <div className="text-xs text-white/55 mt-1">Elevated Platform</div>
              </div>
              <div className="border border-white/10 bg-[#0d1726]/65 p-6 text-center">
                <div className="text-2xl sm:text-3xl font-semibold text-[#2ea3f2]">
                  3 Daily Sessions
                </div>
                <div className="text-xs text-white/55 mt-1">Lunch, High Tea &amp; Dinner</div>
              </div>
              <div className="border border-white/10 bg-[#0d1726]/65 p-6 text-center">
                <div className="text-2xl sm:text-3xl font-semibold text-[#2ea3f2]">2 Partners</div>
                <div className="text-xs text-white/55 mt-1">Soma Vine Village &amp; Zonkers</div>
              </div>
            </div>
          </section>

          {/* Director 1: Mr. Pradeep Pachpatil */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-t border-sky-400/10 pt-16">
            <div className="lg:col-span-5 overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(46,163,242,0.15)]">
              <img
                src="/images/about/pradeep-pachpatil.jpg"
                alt="Mr. Pradeep Pachpatil - Soma Vine Village"
                className="h-[420px] w-full object-cover object-[center_45%]"
              />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block text-[11px] font-semibold tracking-[0.28em] text-sky-400 uppercase">
                DIRECTOR · SOMA VINE VILLAGE
              </span>
              <h2 className="text-3xl sm:text-4xl font-light text-white">
                Mr. Pradeep Pachpatil.
              </h2>
              <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                SomaSky is the elevated sky-dining experience born out of Soma Vine Village,
                founded in 2009 by veteran Indian winemaker and Chairman &amp; Managing Director
                Mr. Pradeep Pachpatil. With over three decades of winemaking expertise and a vision
                that popularized integrated wine tourism in India, Soma Vine Village overlooks the
                scenic Gangapur Dam backwaters and the Sahyadri ranges in Nashik.
              </p>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                Combining precision aviation-grade rigging, curated multi-course hospitality, and
                panoramic vineyard and backwater views, SomaSky hosts 22 guests per flight for
                Lunch, High Tea, and sunset Dinner sessions.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-3">
                <div className="border border-white/10 bg-white/[0.02] p-4">
                  <div className="text-xl font-semibold text-[#2ea3f2]">2009</div>
                  <div className="text-[11px] text-white/50 mt-0.5">Soma Vine Village est.</div>
                </div>
                <div className="border border-white/10 bg-white/[0.02] p-4">
                  <div className="text-xl font-semibold text-[#2ea3f2]">22</div>
                  <div className="text-[11px] text-white/50 mt-0.5">Seats per sky flight</div>
                </div>
                <div className="border border-white/10 bg-white/[0.02] p-4">
                  <div className="text-xl font-semibold text-[#2ea3f2]">100 ft</div>
                  <div className="text-[11px] text-white/50 mt-0.5">Suspension altitude</div>
                </div>
              </div>
            </div>
          </section>

          {/* Director 2: Mr. Amit Chhugani */}
          <section className="border border-white/10 bg-[#0d1726]/65 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block text-[11px] font-semibold tracking-[0.28em] text-sky-400 uppercase">
                DIRECTOR · ZONKERS ADVENTURE PARK
              </span>
              <h2 className="text-3xl sm:text-4xl font-light text-white">Mr. Amit Chhugani</h2>
              <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                Zonkers Adventure Park is the brainchild of Amit Chhugani, visionary entrepreneur who
                recognized the need for a dedicated adventure and sports park in a city like Nashik.
                Started in the year 2014, Zonkers Adventure Park brings together high-energy
                activities, modern facilities, and outdoor fun beside the Gangapur Dam backwaters.
              </p>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                Backed by 20 years of experience in family entertainment centers, the company also
                operates an amusement center at Nashik Road, Samrat Garden, along with popular mall
                entertainment setups known as Mini Fun Land.
              </p>
            </div>
            <div className="lg:col-span-5 flex items-center justify-center bg-white p-6 border border-white/10">
              <img
                src="/images/about/zonkers-logo.png"
                alt="Zonkers Adventure Park"
                className="w-full max-w-[340px] h-auto object-contain"
              />
            </div>
          </section>

          {/* Mission & Vision */}
          <section className="space-y-10 border-t border-sky-400/10 pt-16">
            <div className="space-y-2">
              <span className="inline-block text-[11px] font-semibold tracking-[0.32em] text-sky-400 uppercase">
                MISSION &amp; VISION
              </span>
              <h2 className="text-3xl sm:text-4xl font-light text-white">
                Purpose &amp; direction <span className="text-[#2ea3f2]">in every ascent.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-white/10 bg-[#0d1726]/55 p-8 space-y-3">
                <h3 className="text-xl font-medium text-white">Our Mission</h3>
                <p className="text-sm text-white/65 leading-relaxed">
                  To pair warm, attentive hospitality with thoughtfully sourced culinary menus and
                  effortless event planning—creating safe, joyful sky-dining memories for every
                  guest.
                </p>
              </div>
              <div className="border border-sky-400/30 bg-[#0d1929]/85 p-8 space-y-3 shadow-[0_0_30px_rgba(46,163,242,0.12)]">
                <h3 className="text-xl font-medium text-[#2ea3f2]">Our Vision</h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  To be the most trusted and iconic open-air dining destination for life&apos;s
                  meaningful milestones—from intimate sunsets to unforgettable celebrations in the
                  sky.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
