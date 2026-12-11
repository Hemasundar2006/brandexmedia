"use client";

import React, { useState } from "react";
import {
  Check,
  Mail,
  MapPin,
  MessageCircle,
  Calendar,
  Clock,
  Send,
  RotateCcw,
} from "lucide-react";
import { INQUIRY_SERVICES, TIME_SLOTS } from "@/data/portfolio";
import { Reveal3D } from "./MotionPrimitives";

interface BookDemoSectionProps {
  selectedServices: string[];
  onToggleService: (service: string) => void;
}

export function BookDemoSection({
  selectedServices,
  onToggleService,
}: BookDemoSectionProps) {
  const [date, setDate] = useState("2026-12-10");
  const [timeSlot, setTimeSlot] = useState("10:00 AM IST");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone / WhatsApp number.");
      return;
    }
    if (selectedServices.length === 0) {
      setError("Please select at least one service.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/919010205771?text=${encodeURIComponent(
    `Hi BrandEx Media! I'm ${name || "interested"} (${
      phone || "N/A"
    }). Services: ${
      selectedServices.join(", ") || "General"
    }. Preferred slot: ${date} at ${timeSlot}. Details: ${details || "N/A"}`
  )}`;

  return (
    <section
      id="connect"
      className="py-16 sm:py-24 px-4 sm:px-6 border-b border-white/10 bg-[#050705] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* Left Info Column */}
          <Reveal3D direction="left" className="flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C4E86D]">
                Book a Demo
              </p>
              <h2 className="mt-2 text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[0.98]">
                Let&apos;s <span className="text-[#C4E86D]">Connect</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/70">
                Select the services you need, pick a date and time, and book a
                demo or send the brief straight to our WhatsApp desk.
              </p>
            </div>

            <div className="mt-6 space-y-3.5">
              <a
                href="mailto:teambrandexmedia@gmail.com"
                className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#0B100C] p-4 hover:border-[#C4E86D]/45 transition-colors"
              >
                <Mail className="h-5 w-5 text-[#C4E86D] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                    Connect Through Mail
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    teambrandexmedia@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="https://wa.me/919010205771"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#0B100C] p-4 hover:border-[#C4E86D]/45 transition-colors"
              >
                <MessageCircle className="h-5 w-5 text-[#C4E86D] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                    WhatsApp Desk
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    +91 9010205771 / +91 9494835771
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#0B100C] p-4">
                <MapPin className="h-5 w-5 text-[#C4E86D] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                    Visakhapatnam Studio
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    Lawsons Bay Colony, Pedda Waltair, Vizag 530017
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#C4E86D]">
                    IND · USA
                  </p>
                </div>
              </div>
            </div>
          </Reveal3D>

          {/* Right Interactive Booking & Lead Form */}
          <Reveal3D direction="right" delay={0.12} className="flex">
            <div className="w-full rounded-3xl border border-white/12 bg-[#0B100C] p-5 sm:p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)] flex flex-col justify-center">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C4E86D]/15 border border-[#C4E86D]/40 text-[#C4E86D]">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-white">
                    Demo Booked, {name.split(" ")[0]}!
                  </h3>
                  <p className="mt-2.5 mx-auto max-w-md text-sm leading-relaxed text-white/70">
                    We&apos;ve scheduled your{" "}
                    <span className="font-semibold text-[#C4E86D]">
                      {date} · {timeSlot}
                    </span>{" "}
                    session for {selectedServices.length} service
                    {selectedServices.length > 1 ? "s" : ""}. Our team will
                    reach out on <span className="text-white">{phone}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-7 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#050705] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#C4E86D] hover:text-[#C4E86D] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Book Another Slot</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-white/70">
                      Select Services
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {INQUIRY_SERVICES.map((service) => {
                        const active = selectedServices.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => onToggleService(service)}
                            className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all cursor-pointer ${
                              active
                                ? "border-[#C4E86D] bg-[#C4E86D] text-[#050705] font-semibold"
                                : "border-white/15 bg-[#050705] text-white/75 hover:border-[#C4E86D]/50"
                            }`}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <div className="sm:col-span-5">
                      <label
                        htmlFor="demo-date"
                        className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-white/70"
                      >
                        <Calendar className="h-3 w-3 text-[#C4E86D]" />
                        Preferred Date
                      </label>
                      <input
                        id="demo-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050705] px-3 py-2 text-xs text-white focus:border-[#C4E86D] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-7">
                      <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-white/70">
                        <Clock className="h-3 w-3 text-[#C4E86D]" />
                        Preferred Time
                      </span>
                      <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                        {TIME_SLOTS.map((slot) => {
                          const label = `${slot.time} ${slot.tz}`;
                          const active = timeSlot === label;
                          return (
                            <button
                              key={label}
                              type="button"
                              onClick={() => setTimeSlot(label)}
                              className={`rounded-lg border px-1.5 py-1.5 text-[10px] font-medium transition-all cursor-pointer ${
                                active
                                  ? "border-[#C4E86D] bg-[#C4E86D] text-[#050705] font-semibold"
                                  : "border-white/15 bg-[#050705] text-white/75 hover:border-white/30"
                              }`}
                            >
                              {slot.time}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="connect-name"
                        className="block font-mono text-[11px] uppercase tracking-wider text-white/70"
                      >
                        Your Name *
                      </label>
                      <input
                        id="connect-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050705] px-3.5 py-2 text-sm text-white placeholder:text-white/30 focus:border-[#C4E86D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="connect-phone"
                        className="block font-mono text-[11px] uppercase tracking-wider text-white/70"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="connect-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 90102 05771"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050705] px-3.5 py-2 text-sm text-white placeholder:text-white/30 focus:border-[#C4E86D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="connect-email"
                        className="block font-mono text-[11px] uppercase tracking-wider text-white/70"
                      >
                        Email Address
                      </label>
                      <input
                        id="connect-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@brand.com"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050705] px-3.5 py-2 text-sm text-white placeholder:text-white/30 focus:border-[#C4E86D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="connect-details"
                        className="block font-mono text-[11px] uppercase tracking-wider text-white/70"
                      >
                        Project Details
                      </label>
                      <input
                        id="connect-details"
                        type="text"
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="Launch, shoot, or event brief..."
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050705] px-3.5 py-2 text-sm text-white placeholder:text-white/30 focus:border-[#C4E86D] focus:outline-none"
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-[#C4E86D]">
                      {error}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-2 rounded-full border border-transparent bg-[#C4E86D] px-4 py-2.5 text-sm font-bold text-[#050705] transition-all duration-300 hover:border-white/25 hover:bg-black hover:text-white cursor-pointer"
                    >
                      <span>Book a Demo</span>
                      <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-[#050705] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:border-[#C4E86D] hover:text-[#C4E86D]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send to WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </Reveal3D>
        </div>
      </div>
    </section>
  );
}
