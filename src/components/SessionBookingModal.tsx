"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

export interface SkySession {
  id: string;
  name: string;
  category: string;
  time: string;
  price: string;
  meta: string;
}

const MENU_BY_CATEGORY: Record<
  string,
  { starter: string[]; main: string[]; dessert: string[] }
> = {
  Lunch: {
    starter: ["Vineyard Herb Bruschetta (Veg)", "Spiced Chicken Skewers (Non-Veg)"],
    main: ["Truffle Mushroom Risotto (Veg)", "Herb-Grilled Chicken Medallions (Non-Veg)"],
    dessert: ["Warm Chocolate Fondant", "Seasonal Berry Panna Cotta"],
  },
  "High Tea": {
    starter: ["Artisanal Cheese & Crostini Platter (Veg)", "Smoked Chicken & Herb Tartlets (Non-Veg)"],
    main: ["Assorted Gourmet Sandwiches & Scones", "Masala Chai / Estate Filter Coffee / Iced Tea"],
    dessert: ["Classic Tiramisu Cup", "Pistachio Baklava & Macarons"],
  },
  Dinner: {
    starter: ["Charred Paneer & Chimichurri (Veg)", "Butter-Garlic Prawns (Non-Veg)"],
    main: ["Wild Mushroom & Truffle Pasta (Veg)", "Slow-Roasted Lamb / Grilled Salmon (Non-Veg)"],
    dessert: ["Molten Chocolate Lava Cake", "Saffron Crème Brûlée"],
  },
};

// Sample unavailable day-of-month numbers for demo availability
const UNAVAILABLE_DAYS = new Set([4, 9, 14, 19, 24, 28]);

export const ALL_SKY_SESSIONS: SkySession[] = [
  { id: "Session 1", name: "Lunch", category: "Lunch", time: "2:00 PM – 3:00 PM", price: "₹2,499/-", meta: "45 Mins · 3-Course" },
  { id: "Session 2", name: "High Tea 1", category: "High Tea", time: "4:00 PM – 5:00 PM", price: "₹1,999/-", meta: "45 Mins · 3-Course Snack" },
  { id: "Session 3", name: "Golden Hour High Tea", category: "High Tea", time: "5:30 PM – 6:30 PM", price: "₹2,499/-", meta: "45 Mins · Golden Hour 3-Course" },
  { id: "Session 4", name: "Dinner 1", category: "Dinner", time: "7:30 PM – 8:30 PM", price: "₹2,499/-", meta: "45 Mins · Sunset 3-Course" },
  { id: "Session 5", name: "Dinner 2", category: "Dinner", time: "9:00 PM – 10:00 PM", price: "₹2,499/-", meta: "45 Mins · 3-Course" },
];

export function SessionBookingModal({
  session: initialSession,
  bookedDates,
  onConfirmDate,
  onClose,
  allowSlotSelection = false,
}: {
  session: SkySession;
  bookedDates: string[];
  onConfirmDate: (dateStr: string) => void;
  onClose: () => void;
  allowSlotSelection?: boolean;
}) {
  const [selectedSession, setSelectedSession] = useState<SkySession>(initialSession);
  const session = selectedSession;
  const [sharedBookedDates, setSharedBookedDates] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const syncDates = () => {
      try {
        const stored = JSON.parse(localStorage.getItem("somasky_booked_dates") || "[]");
        if (Array.isArray(stored)) setSharedBookedDates(stored);
      } catch {
        // ignore storage errors
      }
    };
    syncDates();
    window.addEventListener("somasky-booking-updated", syncDates);
    return () => window.removeEventListener("somasky-booking-updated", syncDates);
  }, []);
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const menu = MENU_BY_CATEGORY[session.category] ?? MENU_BY_CATEGORY.Dinner;
  const [starter, setStarter] = useState(menu.starter[0]);
  const [main, setMain] = useState(menu.main[0]);
  const [dessert, setDessert] = useState(menu.dessert[0]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
  const monthLabel = new Date(viewYear, viewMonth).toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const isDayUnavailable = (day: number) => {
    const d = new Date(viewYear, viewMonth, day);
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const dateStr = `${day} ${monthLabel}`;
    return (
      d < startOfToday ||
      UNAVAILABLE_DAYS.has(day) ||
      bookedDates.includes(dateStr) ||
      sharedBookedDates.includes(dateStr)
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate) return;
    setSubmitting(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("to_email", "skyboundadventures01@gmail.com");
      formData.append("subject", `New Sky Dining Booking: ${session.name} (${selectedDate})`);
      formData.append("name", name);
      formData.append("phone", phone);
      if (email.trim()) {
        formData.append("email", email.trim());
      }
      formData.append("service", `${session.name} (${session.time}) - ${session.price}`);
      formData.append(
        "message",
        `Date: ${selectedDate}\nSession: ${session.name} (${session.time})\nStarter: ${starter}\nMain Course: ${main}\nDessert: ${dessert}`
      );
      formData.append("page_url", window.location.href);
      formData.append("form_name", "Session Booking Modal");

      const response = await fetch("https://mail.shreekrishnadigital.com/api/v1/inquiries", {
        method: "POST",
        headers: {
          "x-client-uid": "client-soma-sky-53915867",
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to send booking request. Please try again.");
      }

      try {
        const stored = JSON.parse(localStorage.getItem("somasky_booked_dates") || "[]");
        const next = Array.isArray(stored) ? Array.from(new Set([...stored, selectedDate])) : [selectedDate];
        localStorage.setItem("somasky_booked_dates", JSON.stringify(next));
        setSharedBookedDates(next);
        window.dispatchEvent(new Event("somasky-booking-updated"));
      } catch {
        // ignore storage errors
      }
      onConfirmDate(selectedDate);
      setConfirmed(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl border border-sky-400/30 bg-[#0b131e] p-6 sm:p-8 shadow-[0_0_60px_rgba(46,163,242,0.25)] my-auto max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <span className="text-[10px] font-semibold tracking-[0.28em] text-sky-400 uppercase">
              {session.id} · {session.time}
            </span>
            <h2 className="text-2xl font-medium text-white mt-1">
              Book {session.name}{" "}
              <span className="text-[#2ea3f2] text-lg font-semibold ml-1">{session.price}</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center border border-white/15 text-white/70 hover:text-white hover:border-white/40"
          >
            ✕
          </button>
        </div>

        {confirmed ? (
          <div className="py-10 text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center border border-sky-400/40 bg-sky-500/15 text-sky-400 text-xl">
              ✓
            </div>
            <h3 className="text-2xl font-light text-white">Booking Request Confirmed</h3>
            <p className="text-sm text-white/65 max-w-md mx-auto">
              Thank you, <strong className="text-white">{name}</strong>! Your{" "}
              <strong className="text-sky-300">{session.name}</strong> slot on{" "}
              <strong className="text-white">{selectedDate}</strong> ({session.time}) is
              reserved. We&apos;ll reach out on <strong className="text-white">{phone}</strong>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="sky-btn-glow mt-4 bg-gradient-to-r from-[#2896e8] to-[#38bdf8] px-7 py-3 text-xs font-semibold tracking-[0.18em] text-white uppercase"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-6 space-y-6">
            {allowSlotSelection && (
              <div className="space-y-2">
                <span className="block text-xs font-semibold tracking-[0.2em] text-sky-400 uppercase">
                  Select Slot
                </span>
                <select
                  value={session.id}
                  onChange={(e) => {
                    const found = ALL_SKY_SESSIONS.find((s) => s.id === e.target.value);
                    if (found) {
                      setSelectedSession(found);
                      const nextMenu = MENU_BY_CATEGORY[found.category] ?? MENU_BY_CATEGORY.Dinner;
                      setStarter(nextMenu.starter[0]);
                      setMain(nextMenu.main[0]);
                      setDessert(nextMenu.dessert[0]);
                    }
                  }}
                  className="w-full border border-white/15 bg-[#0d1726] px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                >
                  {ALL_SKY_SESSIONS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.time}) — {s.price}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* 1. Guest Details */}
            <div className="space-y-3">
              <span className="block text-xs font-semibold tracking-[0.2em] text-sky-400 uppercase">
                1. Guest Details
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full border border-white/15 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-sky-400 focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number *"
                  className="w-full border border-white/15 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-sky-400 focus:outline-none"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email (Optional)"
                  className="w-full border border-white/15 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-sky-400 focus:outline-none"
                />
              </div>
            </div>

            {/* 2. Calendar */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[0.2em] text-sky-400 uppercase">
                  2. Select Date
                </span>
                <div className="flex items-center gap-3 text-[11px] text-white/60">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 bg-emerald-400" /> Available
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 bg-white/20" /> Unavailable
                  </span>
                </div>
              </div>

              <div className="border border-white/10 bg-[#0d1726]/70 p-4">
                <div className="flex items-center justify-between mb-3">
                  <button
                    type="button"
                    onClick={prevMonth}
                    className="px-2.5 py-1 border border-white/15 text-xs text-white/80 hover:border-sky-400"
                  >
                    ‹
                  </button>
                  <span className="text-sm font-medium text-white">{monthLabel}</span>
                  <button
                    type="button"
                    onClick={nextMonth}
                    className="px-2.5 py-1 border border-white/15 text-xs text-white/80 hover:border-sky-400"
                  >
                    ›
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] text-white/45 mb-2">
                  {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                    <div key={d}>{d}</div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1.5">
                  {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                    <div key={`empty-${i}`} />
                  ))}
                  {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                    const unavailable = isDayUnavailable(day);
                    const dateStr = `${day} ${monthLabel}`;
                    const isSelected = selectedDate === dateStr;
                    return (
                      <button
                        key={day}
                        type="button"
                        disabled={unavailable}
                        onClick={() => setSelectedDate(dateStr)}
                        className={`py-2 text-xs border transition-colors ${unavailable
                          ? "border-white/5 bg-white/[0.02] text-white/20 line-through cursor-not-allowed"
                          : isSelected
                            ? "border-sky-400 bg-[#2ea3f2] text-white font-semibold"
                            : "border-white/10 bg-emerald-500/10 text-white/90 hover:border-sky-400/70"
                          }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>

                {selectedDate && (
                  <p className="mt-3 text-xs text-emerald-400">
                    ✓ {selectedDate} is available for {session.name}
                  </p>
                )}
              </div>
            </div>

            {/* 3. Choose Menu */}
            <div className="space-y-3">
              <span className="block text-xs font-semibold tracking-[0.2em] text-sky-400 uppercase">
                3. Choose Your Menu ({session.name})
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] text-white/55 mb-1">Starter</label>
                  <select
                    value={starter}
                    onChange={(e) => setStarter(e.target.value)}
                    className="w-full border border-white/15 bg-[#0d1726] px-3 py-2.5 text-xs text-white focus:border-sky-400 focus:outline-none"
                  >
                    {menu.starter.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-white/55 mb-1">Main Course</label>
                  <select
                    value={main}
                    onChange={(e) => setMain(e.target.value)}
                    className="w-full border border-white/15 bg-[#0d1726] px-3 py-2.5 text-xs text-white focus:border-sky-400 focus:outline-none"
                  >
                    {menu.main.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-white/55 mb-1">Dessert</label>
                  <select
                    value={dessert}
                    onChange={(e) => setDessert(e.target.value)}
                    className="w-full border border-white/15 bg-[#0d1726] px-3 py-2.5 text-xs text-white focus:border-sky-400 focus:outline-none"
                  >
                    {menu.dessert.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {error && <p className="text-xs text-red-400">{error}</p>}

            <button
              type="submit"
              disabled={!selectedDate || submitting}
              className="sky-btn-glow w-full bg-gradient-to-r from-[#2896e8] to-[#38bdf8] py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-all hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {submitting
                ? "Confirming..."
                : selectedDate
                  ? "Confirm Booking →"
                  : "Select an Available Date to Continue"}
            </button>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}
