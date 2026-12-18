import Link from "next/link";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Pricing", href: "/activities/sky-dinner" },
  { label: "Packages", href: "/packages" },
  { label: "Menu", href: "/#culinary" },
  { label: "Gallery", href: "/gallery" },
];

const MORE_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQ", href: "/#faq" },
  { label: "Terms & Conditions", href: "/#footer" },
  { label: "Safety & Security", href: "/#experience" },
  { label: "Reschedule request", href: "/reschedule" },
];

export function Footer() {
  return (
    <footer id="footer" className="relative z-10 border-t border-white/10 bg-transparent py-16 px-5 lg:px-10">
      <div className="mx-auto max-w-[1380px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Brand (keeping existing cloud logo) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <img
                src="/images/somasky-logo.png"
                alt="SomaSky"
                className="h-11 w-auto object-contain"
              />
              <span className="h-8 w-px bg-white/15" aria-hidden="true" />
              <div className="flex flex-col items-start justify-center leading-none">
                <span className="text-[9px] font-semibold tracking-[0.22em] text-white/55 uppercase mb-1">
                  POWERED BY
                </span>
                <img
                  src="/zonker.PNG"
                  alt="Zonkers Adventure Park"
                  className="h-7 w-auto object-contain"
                />
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Suspended sky dining, curated menus, and unforgettable sunset views.
            </p>
          </div>

          {/* Explore */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-[11px] font-semibold tracking-[0.25em] text-sky-400 uppercase">
              EXPLORE
            </h3>
            <ul className="space-y-2.5">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/65 hover:text-[#2ea3f2] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold tracking-[0.25em] text-sky-400 uppercase">
              MORE
            </h3>
            <ul className="space-y-2.5">
              {MORE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/65 hover:text-[#2ea3f2] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Contact */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold tracking-[0.25em] text-sky-400 uppercase">
              LOCATION &amp; CONTACT
            </h3>
            <div className="space-y-3 text-sm text-white/65">
              <div className="flex items-start gap-2.5">
                <span className="text-[#2ea3f2] mt-0.5">📍</span>
                <span>Soma Vine Village, Gangapur Dam, Nashik, Maharashtra 422222</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-[#2ea3f2]">📞</span>
                <a href="tel:+919168782828" className="hover:text-[#2ea3f2] transition-colors">
                  +91 91687 82828
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-[#2ea3f2]">🕒</span>
                <span>Daily · 11:00 AM – 10:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <p>© 2026 SomaSky. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/#experience" className="hover:text-white transition-colors">
              Safety &amp; Security
            </Link>
            <Link href="/#footer" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
