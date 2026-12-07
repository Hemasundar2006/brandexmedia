"use client";

import React, { useState } from "react";
import { Calendar, Check, Clock, X } from "lucide-react";

interface BookDemoModalProps {
  open: boolean;
  onClose: () => void;
}

const TIME_SLOTS = [
  "Tue · 10:00 AM EST",
  "Wed · 11:30 AM EST",
  "Thu · 2:00 PM EST",
  "Fri · 10:30 AM IST",
];

export function BookDemoModal({ open, onClose }: BookDemoModalProps) {
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [email, setEmail] = useState("");
  const [booked, setBooked] = useState(false);

  if (!open) return null;

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setBooked(true);
  };

  const handleClose = () => {
    setBooked(false);
    setEmail("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book a Demo with BrandEx Media"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-white/15 bg-[#0B100C] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#050705] text-white hover:bg-[#C4E86D] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {booked ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C4E86D]/15 border border-[#C4E86D]/40 text-[#C4E86D]">
              <Check className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-white">
              Demo Call Reserved
            </h3>
            <p className="mt-2 text-sm text-white/70">
              We&apos;ve sent a calendar invite for{" "}
              <span className="font-medium text-[#C4E86D]">{slot}</span> to{" "}
              <span className="font-medium text-white">{email}</span>.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 w-full rounded-full bg-[#C4E86D] py-3 text-sm font-bold text-[#050705] hover:bg-[#d8f38f] transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleBook} className="space-y-5">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#C4E86D]">
                <Calendar className="h-3.5 w-3.5" />
                15-Min Discovery
              </span>
              <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-white">
                Book a Demo
              </h3>
              <p className="mt-1 text-sm text-white/70">
                Walk through our Production Studio workflow, Event Management,
                and Digital Marketing sprints.
              </p>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-white/75">
                Select a Time Slot
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {TIME_SLOTS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSlot(item)}
                    className={`flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-medium transition-all cursor-pointer ${
                      slot === item
                        ? "border-[#C4E86D] bg-[#C4E86D] text-[#050705] font-bold"
                        : "border-white/15 bg-[#050705] text-white/75 hover:border-white/30"
                    }`}
                  >
                    <Clock className="h-3 w-3 shrink-0" />
                    <span className="truncate">{item}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="demo-email"
                className="block text-xs font-semibold uppercase tracking-wider text-white/75"
              >
                Work Email
              </label>
              <input
                id="demo-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-2 w-full rounded-xl border border-white/15 bg-[#050705] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#C4E86D] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#C4E86D] py-3.5 text-sm font-bold text-[#050705] hover:bg-[#d8f38f] transition-colors cursor-pointer"
            >
              Confirm Demo Slot
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
