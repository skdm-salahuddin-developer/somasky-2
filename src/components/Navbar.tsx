"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { SessionBookingModal, ALL_SKY_SESSIONS } from "@/src/components/SessionBookingModal";

const ACTIVITIES = [
  { label: "Sky Dinner", href: "/activities/sky-dinner" },
  { label: "Bungee Jumping", href: "/activities/bungee-jumping" },
  { label: "Reverse Bungee", href: "/activities/reverse-bungee" },
  { label: "Inflatable Water Park", href: "/activities/inflatable-water-park" },
];

const NAV_LINKS = [
  { label: "PACKAGES", href: "/packages" },
  { label: "GALLERY", href: "/gallery" },
  { label: "ABOUT US", href: "/about" },
  { label: "CONTACT US", href: "/contact" },
  { label: "RESCHEDULE REQUEST", href: "/reschedule" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activitiesOpen, setActivitiesOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookedDates, setBookedDates] = useState<string[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActivitiesOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-[#04070d]/90 backdrop-blur-md border-b border-white/10 py-3"
        : "bg-gradient-to-b from-black/75 via-black/35 to-transparent py-5"
        }`}
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 lg:px-10">
        {/* Left: Brand Logos */}
        <Link href="/" className="flex items-center gap-1 shrink-0">
          <img
            src="/images/somasky-logo.png"
            alt="SomaSky"
            className="h-8 sm:h-9 xl:h-10 w-auto object-contain"
          />
          <span className="h-6 sm:h-7 w-px bg-white/20 shrink-0" aria-hidden="true" />
          <div className="flex flex-col items-start justify-center leading-none">
            <span className="text-[7px] sm:text-[8px] font-semibold tracking-[0.2em] text-white/65 uppercase mb-0.5">
              POWERED BY
            </span>
            <img
              src="/zonker.PNG"
              alt="Zonkers Adventure Park"
              className="h-5 sm:h-6 xl:h-7 w-auto object-contain"
            />
          </div>
        </Link>

        {/* Center: Nav Links */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-7">
          {/* ACTIVITIES Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setActivitiesOpen((prev) => !prev)}
              className="flex items-center gap-1.5 text-[11px] xl:text-[12px] font-medium tracking-[0.14em] xl:tracking-[0.18em] text-white/85 hover:text-white transition-colors"
            >
              <span>ACTIVITIES</span>
              <svg
                className={`h-3.5 w-3.5 transition-transform duration-200 ${activitiesOpen ? "rotate-180" : ""
                  }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {activitiesOpen && (
              <div className="absolute left-0 top-full mt-4 w-60 bg-white p-3 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                <ul className="space-y-1">
                  {ACTIVITIES.map((act) => (
                    <li key={act.label}>
                      <Link
                        href={act.href}
                        onClick={() => setActivitiesOpen(false)}
                        className="block px-4 py-2.5 text-sm font-medium text-[#0b131e] hover:bg-sky-50 hover:text-[#2ea3f2] transition-colors"
                      >
                        {act.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[11px] xl:text-[12px] font-medium tracking-[0.14em] xl:tracking-[0.18em] text-white/80 hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: Language, Instagram, Gift Card, Book Now */}
        <div className="hidden lg:flex items-center gap-3">
          {/* <button
            type="button"
            className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-[11px] font-medium tracking-wider text-white/90 hover:border-white/40 transition-colors"
          >
            <img
              src="https://flagcdn.com/w20/gb.png"
              alt="EN"
              className="h-3.5 w-5 rounded-[2px] object-cover"
            />
            <span>EN</span>
          </button> */}

          <a
            href="https://www.instagram.com/dinnerinthesky/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 hover:border-white/40 hover:text-white transition-colors"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>

          <button
            type="button"
            onClick={() => setBookingOpen(true)}
            className="sky-btn-glow rounded-full bg-gradient-to-r from-[#2896e8] to-[#38bdf8] px-5 py-2 text-[11px] font-semibold tracking-[0.16em] text-white transition-all hover:brightness-110"
          >
            BOOK NOW
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white"
          aria-label="Toggle Menu"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#04070d]/95 backdrop-blur-xl border-b border-white/10 px-6 py-6 space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-[0.18em] text-sky-400">ACTIVITIES</p>
            <div className="pl-3 space-y-2">
              {ACTIVITIES.map((act) => (
                <Link
                  key={act.label}
                  href={act.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm text-white/85 hover:text-white"
                >
                  {act.label}
                </Link>
              ))}
            </div>
          </div>
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium tracking-[0.16em] text-white/85 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-4 flex flex-wrap gap-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setBookingOpen(true);
              }}
              className="sky-btn-glow rounded-full bg-gradient-to-r from-[#2896e8] to-[#38bdf8] px-5 py-2 text-xs font-semibold tracking-[0.16em] text-white"
            >
              BOOK NOW
            </button>
          </div>
        </div>
      )}
      {bookingOpen && (
        <SessionBookingModal
          session={ALL_SKY_SESSIONS[0]}
          bookedDates={bookedDates}
          onConfirmDate={(dateStr) => setBookedDates((prev) => [...prev, dateStr])}
          onClose={() => setBookingOpen(false)}
          allowSlotSelection
        />
      )}
    </header>
  );
}
