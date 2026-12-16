"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Camera, Check, Phone, Sparkles, Star } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const DISCIPLINES = [
  {
    id: "weddings",
    label: "Luxury Weddings",
    headline: "Georgian Dublin elegance meets Italian cinema.",
    desc: "Editorial bridal portraits, architectural city strolls, and heartfelt candid storytelling crafted for couples across Dublin, Wicklow, and destination venues.",
    image: "/images/dolcearte-hero.jpg",
  },
  {
    id: "editorial",
    label: "Fashion & Editorial",
    headline: "Couture lighting and magazine-cover poise.",
    desc: "Tailored lookbooks, designer campaigns, and fine-art portrait sessions built with bold composition and warm filmic colour grading.",
    image: "/images/dolcearte-editorial.jpg",
  },
];

export default function DolceArteHome() {
  const [tab, setTab] = useState("weddings");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", date: "" });

  const current = DISCIPLINES.find((d) => d.id === tab) ?? DISCIPLINES[0];

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#191416]">
      <header className="sticky top-0 z-50 border-b border-[#191416]/10 bg-[#FAF7F2]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#" className="flex flex-col">
            <span className="font-serif text-2xl font-medium tracking-wide">
              Dolce Arte
            </span>
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#7A1F33]">
              Fernando Quilindo · Dublin 4
            </span>
          </a>

          <a
            href="#inquire"
            className="rounded-full bg-[#7A1F33] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition hover:bg-[#191416]"
          >
            Reserve Date
          </a>
        </div>
      </header>

      {/* Vogue Italia Editorial Hero */}
      <section className="pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7A1F33]/25 bg-white px-4 py-1.5 text-xs font-medium text-[#7A1F33]">
              <Star className="h-3.5 w-3.5 fill-[#C8A25F] text-[#C8A25F]" />
              <span>4.9★ Dublin Wedding &amp; Fashion Photographer · 8A Belmont Ave</span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="font-serif mx-auto mt-6 max-w-4xl text-5xl leading-[1.02] font-normal sm:text-7xl"
            >
              Artistic wedding &amp; editorial photography with{" "}
              <span className="italic text-[#7A1F33]">timeless romance</span>.
            </motion.h1>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="#inquire"
                className="inline-flex items-center gap-2 rounded-full bg-[#191416] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition hover:bg-[#7A1F33]"
              >
                Check Wedding Dates <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com/dolce.arte.wedding.photografer"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#191416]/20 px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                <Camera className="h-4 w-4 text-[#7A1F33]" /> @dolce.arte.wedding.photografer
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.14, ease: EASE }}
            className="mt-12 overflow-hidden rounded-[2rem] border border-[#191416]/10 shadow-2xl"
          >
            <img
              src="/images/dolcearte-hero.jpg"
              alt="Editorial Dublin wedding couple walking past Georgian townhouses"
              className="aspect-[21/9] w-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Interactive Discipline Showcase */}
      <section className="bg-[#191416] py-24 text-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#C8A25F]">
              <Sparkles className="h-4 w-4" /> By Fernando Quilindo
            </span>
            <div className="inline-flex rounded-full border border-white/15 bg-white/5 p-1">
              {DISCIPLINES.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setTab(d.id)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                    tab === d.id
                      ? "bg-[#C8A25F] text-[#191416]"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mt-12 grid items-center gap-10 lg:grid-cols-12"
            >
              <div className="overflow-hidden rounded-3xl border border-white/10 lg:col-span-7">
                <img
                  src={current.image}
                  alt={current.headline}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="lg:col-span-5">
                <h2 className="font-serif text-4xl font-normal">
                  {current.headline}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/75">
                  {current.desc}
                </p>
                <a
                  href="#inquire"
                  className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A25F] underline underline-offset-4"
                >
                  Request Full Portfolio &amp; Brochure{" "}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Enquiry */}
      <section id="inquire" className="py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7A1F33]">
            8A Belmont Ave · Dublin, Ireland
          </span>
          <h2 className="font-serif mt-3 text-4xl font-normal">
            Inquire with Fernando
          </h2>
          <p className="mt-2 text-sm text-[#191416]/70">
            Mobile:{" "}
            <a href="tel:0838562558" className="font-semibold underline">
              083 856 2558
            </a>
          </p>

          {sent ? (
            <div className="mt-8 rounded-2xl bg-[#7A1F33] p-8 text-[#FAF7F2]">
              <Check className="mx-auto h-9 w-9" />
              <h3 className="font-serif mt-3 text-2xl">
                Grazie, {form.name}!
              </h3>
              <p className="mt-2 text-sm text-[#FAF7F2]/85">
                Fernando will check {form.date || "your date"} and reply on{" "}
                {form.phone}.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-8 grid gap-4 sm:grid-cols-2"
            >
              <input
                required
                type="text"
                placeholder="Your names"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-xl border border-[#191416]/15 bg-white px-4 py-3.5 text-sm outline-none focus:border-[#7A1F33]"
              />
              <input
                required
                type="tel"
                placeholder="Phone number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="rounded-xl border border-[#191416]/15 bg-white px-4 py-3.5 text-sm outline-none focus:border-[#7A1F33]"
              />
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="rounded-xl border border-[#191416]/15 bg-white px-4 py-3.5 text-sm outline-none focus:border-[#7A1F33] sm:col-span-2"
              />
              <button
                type="submit"
                className="rounded-full bg-[#7A1F33] py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF7F2] transition hover:bg-[#191416] sm:col-span-2"
              >
                Check Availability
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-[#191416]/10 py-8 text-xs text-[#191416]/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 sm:flex-row lg:px-10">
          <p>© {new Date().getFullYear()} Dolce Arte · Fernando Quilindo · Dublin</p>
          <p className="inline-flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 text-[#7A1F33]" /> 083 856 2558
          </p>
        </div>
      </footer>
    </div>
  );
}
