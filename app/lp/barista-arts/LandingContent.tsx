"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import type { IconType } from "react-icons";
import { FaWhatsapp } from "react-icons/fa";
import {
  FiArrowRight,
  FiAward,
  FiCalendar,
  FiCheck,
  FiClock,
  FiCoffee,
  FiDroplet,
  FiHeart,
  FiLayers,
  FiMapPin,
  FiShield,
  FiUsers,
  FiZap,
} from "react-icons/fi";
import ContactForm from "../../_components/contactform";
import SiteHeader from "../../_components/SiteHeader";
import SiteFooter from "../../_components/SiteFooter";
import { registrationFormUrlForCourse } from "../../data/registration";
import PosterHero from "./PosterHero";
import MachineShowcase from "./MachineShowcase";
import BaristaStudentsBento from "../../courses/barista-arts/BaristaStudentsBento";

const COURSE_ID = "barista-arts";
const REGISTRATION_URL = registrationFormUrlForCourse(COURSE_ID)!;
const WHATSAPP_HREF = "https://wa.me/6582216423";
const WHATSAPP_DISPLAY = "+65 8221 6423";
/** Monthly price from the ad poster, shown everywhere on this page. */
const MONTHLY_PRICE = "S$199";

const trustChips = [
  "No experience needed",
  "Weekend classes",
  "Certificate on completion",
];

const skills: { title: string; detail: string; icon: IconType }[] = [
  {
    title: "Espresso extraction",
    detail: "Dial in the grind, dose, and pull consistent shots on a commercial machine.",
    icon: FiZap,
  },
  {
    title: "Milk steaming & latte art",
    detail: "Texture silky microfoam and pour hearts, tulips, and rosettas by hand.",
    icon: FiDroplet,
  },
  {
    title: "Specialty beverages",
    detail: "Build the full café menu, from flat whites to iced and signature drinks.",
    icon: FiCoffee,
  },
  {
    title: "Café workflow",
    detail: "Work a live service bar with speed, order flow, and clean station habits.",
    icon: FiLayers,
  },
  {
    title: "Customer service",
    detail: "Greet, take orders, and handle the counter the way busy cafés expect.",
    icon: FiHeart,
  },
  {
    title: "Hygiene & equipment care",
    detail: "Keep to food-safety standards and maintain grinders and machines daily.",
    icon: FiShield,
  },
];

const latteArt = [
  "/barista_images/latteart1.png",
  "/barista_images/latteart2.png",
  "/barista_images/latteart3.png",
  "/barista_images/latteart4.png",
  "/barista_images/latteart5.png",
  "/barista_images/latteart6.png",
];

const proofStats: { value: string; label: string }[] = [
  { value: "36", label: "Hands-on contact hours" },
  { value: "12", label: "Weekend classes" },
  { value: "1:15", label: "Trainer-to-student ratio" },
  { value: "16+", label: "Open from age 16" },
];

const snapshot: { label: string; value: string; icon: IconType }[] = [
  { label: "Duration", value: "12 weeks · part time", icon: FiCalendar },
  { label: "Schedule", value: "Weekends · 3 hours a class", icon: FiClock },
  { label: "Certificate", value: "Certificate in Barista Arts", icon: FiAward },
  { label: "Campus", value: "Beach Road · near Bugis MRT", icon: FiMapPin },
];

const includes = [
  "Live espresso-machine practice every class",
  "Three assessed modules with a café simulation",
  "Small groups for real hands-on bar time",
  "Certificate in Barista Arts on completion",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};
const viewport = { once: true, margin: "-70px" } as const;

export default function LandingContent() {
  // The hero has its own WhatsApp button, so the floating one waits until the
  // hero is off screen instead of covering the price seal.
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("poster-hero");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) =>
      setPastHero(!entry.isIntersecting)
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <a
        href="#enquire"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow"
      >
        Skip to enquiry form
      </a>

      <SiteHeader />

      <main className="flex-1">
        <PosterHero monthlyPrice={MONTHLY_PRICE} whatsappHref={WHATSAPP_HREF} />

        {/* ─────────────── Offer details + enquiry form ─────────────── */}
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div className="absolute inset-0">
            <Image
              alt="A barista pouring latte art into a cup at an espresso bar"
              src="/heroimages/barista-lp-hero.jpg"
              fill
              sizes="100vw"
              className="object-cover object-[60%_center]"
            />
            {/* Navy gradient: dark behind the copy, opening up to the right. */}
            <div className="absolute inset-0 bg-linear-to-r from-[#0c1a30]/96 via-[#0c1a30]/80 to-[#0c1a30]/35" />
            <div className="absolute inset-0 bg-linear-to-t from-[#0c1a30] via-transparent to-[#0c1a30]" />
          </div>

          <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-20">
            {/* Left — offer */}
            <div className="max-w-xl">
              <h2
                className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px]"
              >
                Become a Barista in{" "}
                <span className="text-(--brand)">12&nbsp;weekends</span>
              </h2>

              <p
                className="mt-5 text-base leading-relaxed text-white/90 sm:text-lg"
              >
                A hands-on barista course at our Beach Road campus. Master espresso,
                milk steaming, and latte art across 36 contact hours, then earn your
                Certificate in Barista Arts. No experience needed.
              </p>

              <div
                className="mt-6 flex flex-wrap gap-2"
              >
                {trustChips.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-semibold text-white/85 backdrop-blur"
                  >
                    <FiCheck className="h-3.5 w-3.5 text-(--brand)" aria-hidden />
                    {chip}
                  </span>
                ))}
              </div>

              {/* Price panel — the S$600 total fee leads; the monthly price
                  and the scarcity line sit beside it. */}
              <div
                className="mt-7 inline-flex max-w-full flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl border border-white/15 bg-white/8 px-5 py-4 backdrop-blur"
              >
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold leading-none tracking-tight text-(--brand)">
                    S$600
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-white/60">
                    Total
                    <br />
                    course fee
                  </span>
                </div>
                <div className="hidden h-10 w-px bg-white/15 sm:block" aria-hidden />
                <div className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-white/85">
                    Or {MONTHLY_PRICE} a month for 3 months
                  </span>
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-(--brand)">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--brand) opacity-70 motion-reduce:hidden" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-(--brand)" />
                    </span>
                    Limited seats this intake
                  </span>
                </div>
              </div>

              <div
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition hover:bg-[#1ebe5d] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden />
                  Chat on WhatsApp
                </a>
              </div>

              <p
                className="mt-5 text-xs font-medium text-white/75"
              >
                Weekend classes · Beach Road (The Plaza), near Bugis &amp; Nicoll
                Highway MRT.
              </p>
            </div>

            {/* Right — lead form */}
            <div
              id="enquire"
              className="scroll-mt-24"
            >
              <ContactForm
                initialCourseId={COURSE_ID}
                intakeCards
                heading="Start your barista journey"
                subheading="Get course details and the next intake dates — we reply within 24 hours."
              />
            </div>
          </div>
        </section>

        {/* ─────────────── Latte art showcase ─────────────── */}
        <section className="bg-slate-950 py-14 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="mx-auto max-w-2xl text-center">
              <div className="text-[13px] font-semibold tracking-widest text-(--brand)">
                WHAT YOU&apos;LL POUR
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Original pictures from our beloved students
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/70">
                Every design below was poured by a Lumax Academy student. You&apos;ll
                start with hearts and build to tulips and rosettas on the bar.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
              {latteArt.map((src, i) => (
                <motion.div
                  key={src}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                  transition={{ duration: 0.45, ease: "easeOut", delay: (i % 3) * 0.06 }}
                  className="group relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-white/5"
                >
                  <Image
                    alt="Latte art poured by a Lumax Academy barista student"
                    src={src}
                    fill
                    sizes="(min-width: 640px) 33vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────────── Skills you'll master ─────────────── */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="mx-auto max-w-2xl text-center">
              <div className="text-[13px] font-semibold tracking-widest text-(--brand)">
                SKILLS YOU&apos;LL MASTER
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Everything a working barista does
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Three modules take you from your first shot to a full café service,
                all practised on commercial equipment.
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((skill, i) => (
                <motion.div
                  key={skill.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                  transition={{ duration: 0.45, ease: "easeOut", delay: (i % 3) * 0.06 }}
                  className="group rounded-3xl border border-(--border) bg-white p-6 shadow-[0_18px_70px_-65px_rgba(2,6,23,0.6)] transition hover:-translate-y-0.5 hover:shadow-[0_28px_80px_-60px_rgba(2,6,23,0.55)]"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-(--surface-2) text-(--brand) ring-1 ring-black/5 transition group-hover:bg-(--brand) group-hover:text-white">
                    <skill.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold text-slate-950">
                    {skill.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {skill.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────────── Commercial espresso machine ─────────────── */}
        <MachineShowcase />

        {/* ─────────────── Students in action ─────────────── */}
        <BaristaStudentsBento />

        {/* ─────────────── Proof / why Lumax ─────────────── */}
        <section className="bg-(--surface-2) py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
              <div>
                <div className="text-[13px] font-semibold tracking-widest text-(--brand)">
                  WHY TRAIN WITH US
                </div>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                  Real bar time, small groups, a certificate that counts
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Classes stay small so you get hands-on time on the machine every
                  session — not just a demonstration. You finish with a Certificate
                  in Barista Arts and the confidence to work a live café bar.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  {proofStats.map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="show"
                      viewport={viewport}
                      transition={{ duration: 0.45, ease: "easeOut", delay: (i % 2) * 0.08 }}
                      className="rounded-3xl border border-(--border) bg-white p-5 shadow-[0_18px_70px_-65px_rgba(2,6,23,0.6)]"
                    >
                      <div className="text-3xl font-extrabold text-(--brand)">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-xs font-semibold leading-snug text-slate-500">
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={viewport}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative"
              >
                <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-linear-to-br from-(--brand)/25 via-transparent to-(--brand-2)/20 blur-2xl" />
                <div className="overflow-hidden rounded-[2rem] border border-white bg-white shadow-[0_24px_90px_-55px_rgba(2,6,23,0.6)]">
                  <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]">
                    <Image
                      alt="Students in a Lumax Academy barista training class"
                      src="/barista_images/barista-students/barista-1.jpeg"
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ─────────────── Course snapshot + fees ─────────────── */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-stretch lg:gap-10">
              {/* Snapshot */}
              <div>
                <div className="text-[13px] font-semibold tracking-widest text-(--brand)">
                  COURSE SNAPSHOT
                </div>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                  The details at a glance
                </h2>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {snapshot.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start gap-4 rounded-3xl border border-(--border) bg-white p-5 shadow-[0_18px_70px_-65px_rgba(2,6,23,0.6)]"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-(--surface-2) text-(--brand) ring-1 ring-black/5">
                        <item.icon className="h-5 w-5" aria-hidden />
                      </span>
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          {item.label}
                        </div>
                        <div className="mt-1 text-sm font-extrabold leading-snug text-slate-950">
                          {item.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <ul className="mt-6 grid gap-2.5">
                  {includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-semibold leading-relaxed text-slate-700"
                    >
                      <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-(--brand)" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Fee card */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="flex flex-col overflow-hidden rounded-[2rem] border border-(--border) bg-white shadow-[0_24px_90px_-60px_rgba(2,6,23,0.6)]"
              >
                <div className="relative overflow-hidden bg-linear-to-r from-[#193764] to-[#244b82] px-6 py-6 text-white">
                  <span className="absolute right-5 top-5 max-[359px]:static max-[359px]:mb-3 inline-flex items-center rounded-full bg-[#e0362c] px-3 py-1 text-xs font-bold text-white shadow-md shadow-black/20">
                    Save 50%
                  </span>
                  <div className="text-sm font-semibold text-white/65">
                    Total course fee
                  </div>
                  <div className="mt-2 flex flex-wrap items-end gap-x-4 gap-y-1">
                    <span className="relative inline-block text-2xl font-bold leading-none text-white/50">
                      <span className="sr-only">Was </span>S$1200
                      <span
                        aria-hidden
                        className="absolute left-[-6%] top-1/2 h-[3px] w-[112%] -rotate-[14deg] rounded-full bg-[#e0362c]"
                      />
                    </span>
                    <span className="flex items-baseline gap-2">
                      <span className="text-6xl font-extrabold leading-none tracking-tight text-(--brand)">
                        <span className="sr-only">Now </span>S$600
                      </span>
                      <span className="text-base font-semibold text-white/70">
                        all-in
                      </span>
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                    Or {MONTHLY_PRICE} a month for 3 months. Covers
                    registration, tuition, and materials for all three modules.
                  </p>
                </div>

                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex items-center gap-3.5 rounded-2xl border-2 border-[#e0362c] bg-[#fff1f0] p-4">
                    <span className="relative flex h-3 w-3 shrink-0" aria-hidden>
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e0362c] opacity-60 motion-reduce:hidden" />
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-[#e0362c]" />
                    </span>
                    <span className="leading-snug">
                      <span className="block text-base font-extrabold text-[#b3241b]">
                        Limited seats only
                      </span>
                      <span className="block text-sm font-semibold text-slate-700">
                        Seats are filling fast for this intake.
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl bg-(--surface-2) p-4">
                    <FiUsers className="h-5 w-5 shrink-0 text-(--brand)" aria-hidden />
                    <span className="text-sm font-semibold text-slate-700">
                      Open to beginners from age 16 — no prior experience required.
                    </span>
                  </div>
                  <a
                    href={REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-xl bg-(--brand) px-6 py-3 text-sm font-semibold text-[#193764] shadow-lg shadow-[#faa426]/25 transition active:translate-y-px hover:brightness-110"
                  >
                    Register for this course
                    <FiArrowRight className="ml-2 h-4 w-4" aria-hidden />
                  </a>
                  <a
                    href="#enquire"
                    className="inline-flex items-center justify-center rounded-xl border border-(--border) bg-white px-6 py-3 text-sm font-semibold text-[#193764] transition active:translate-y-px hover:bg-slate-50"
                  >
                    Ask a question first
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ─────────────── Final CTA ─────────────── */}
        <section className="relative overflow-hidden bg-(--surface-2) py-16 sm:py-24">
          <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-(--brand)/15 blur-3xl" />
          <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-(--brand-2)/10 blur-3xl" />
          <div className="relative mx-auto max-w-3xl px-4 text-center">
            <div className="text-[13px] font-semibold tracking-widest text-(--brand)">
              NEXT INTAKE IS FILLING
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Ready to pull your first shot?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              Send one message and our team shares the next intake dates, the weekend
              schedule, and how to secure your seat.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:items-center">
              <a
                href="#enquire"
                className="inline-flex items-center justify-center rounded-xl bg-(--brand) px-7 py-3.5 text-sm font-semibold text-[#193764] shadow-lg shadow-[#faa426]/25 transition active:translate-y-px hover:brightness-110"
              >
                Fill the enquiry form
                <FiArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition hover:bg-[#1ebe5d] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden />
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter topTone="cream" />

      {/* Mobile-only floating WhatsApp contact */}
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className={`${pastHero ? "inline-flex" : "hidden"} fixed bottom-20 right-5 z-50 h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/25 ring-4 ring-white/70 transition active:translate-y-px hover:bg-[#1ebe5d] lg:hidden`}
      >
        <FaWhatsapp className="h-7 w-7" aria-hidden />
      </a>
    </div>
  );
}
