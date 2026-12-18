"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { FiMapPin, FiPause, FiPlay } from "react-icons/fi";

import styles from "./HeroSection.module.css";

// `focus` is the object-position that keeps faces and caps in frame when the
// panel is shorter or narrower than the 3:4 photo.
const SLIDES = [
  {
    src: "/graduation/hero/cap-toss.webp",
    alt: "Lumax Academy graduates throwing their mortarboards into the air outside The Plaza on Beach Road",
    label: "Caps in the air outside The Plaza",
    focus: "50% 60%",
  },
  {
    src: "/graduation/hero/campus-steps.webp",
    alt: "Graduates in black gowns and blue stoles seated in rows on the campus steps",
    label: "The class on the front steps",
    focus: "50% 72%",
  },
  {
    src: "/graduation/hero/heart.webp",
    alt: "Two graduates making a heart with their hands in front of the Lumax Academy crest",
    label: "Two graduates, one heart",
    focus: "50% 45%",
  },
  {
    src: "/graduation/hero/plaza-sign.webp",
    alt: "Graduating group holding their mortarboards beside The Plaza sign",
    label: "Together at Beach Road",
    focus: "50% 65%",
  },
  {
    src: "/graduation/hero/cap-and-crest.webp",
    alt: "A smiling graduate holding a mortarboard up to the Lumax Academy crest",
    label: "Learn, lead, succeed",
    focus: "50% 35%",
  },
];

// One-off mortarboard toss. x/y are how far each cap travels from the launch
// point, as a share of the photo panel.
const CAPS = [
  { left: 18, x: -16, y: 58, size: 46, spin: -300, delay: 0.35 },
  { left: 32, x: -7, y: 76, size: 62, spin: 340, delay: 0.55 },
  { left: 46, x: -2, y: 66, size: 38, spin: -260, delay: 0.4 },
  { left: 60, x: 6, y: 80, size: 54, spin: 290, delay: 0.7 },
  { left: 74, x: 12, y: 62, size: 42, spin: -330, delay: 0.5 },
  { left: 84, x: 9, y: 72, size: 34, spin: 380, delay: 0.85 },
];

const STATS = [
  { value: "7", label: "certificate courses" },
  { value: "36h", label: "hands-on training" },
  { value: "1:20", label: "class ratio" },
  { value: "6 days", label: "open, closed Thursday" },
];

function Mortarboard() {
  return (
    <svg viewBox="0 0 64 48" aria-hidden className="block w-full">
      <path d="M16 22v12c0 5 7 9 16 9s16-4 16-9V22L32 29Z" fill="#0b1424" />
      <path d="M32 4 63 17 32 30 1 17Z" fill="#16233d" />
      <path
        d="M32 17 52 22v15"
        fill="none"
        stroke="#faa426"
        strokeWidth="2"
      />
      <path d="M49 36h6l2 10h-10Z" fill="#faa426" />
    </svg>
  );
}

export default function HeroSection() {
  const [active, setActive] = useState(0);
  // Highest slide reached, so photos load one step ahead and then stay mounted.
  const [reached, setReached] = useState(0);
  const [paused, setPaused] = useState(false);

  const show = (index: number) => {
    setActive(index);
    setReached((r) => Math.max(r, index));
  };

  return (
    <section
      className="relative isolate overflow-hidden bg-[#0f1b2d] text-white"
      aria-labelledby="hero-title"
    >
      {/* Photo panel: stacked above the copy on mobile, bleeds right on desktop */}
      <div
        className={`${paused ? styles.paused : ""} relative h-[clamp(240px,90vw,46svh)] w-full md:h-[clamp(320px,80vw,56svh)] overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[min(56%,880px)]`}
        role="group"
        aria-roledescription="carousel"
        aria-label="Graduation photos, November 2026"
      >
        {SLIDES.map((s, i) =>
          i <= reached + 1 ? (
            <div
              key={s.src}
              className={`${styles.slide} ${i === active ? styles.slideActive : ""}`}
              aria-hidden={i !== active}
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                preload={i === 0}
                sizes="(min-width: 1024px) 56vw, 100vw"
                className={`${styles.photo} object-cover`}
                style={{ objectPosition: s.focus }}
              />
            </div>
          ) : null,
        )}

        <div className={styles.overlay} aria-hidden />

        <div className={styles.caps} aria-hidden>
          {CAPS.map((c) => (
            <span
              key={c.left}
              className={styles.capX}
              style={
                {
                  left: `${c.left}%`,
                  width: c.size,
                  "--x": `${c.x}cqw`,
                  "--y": `${-c.y}cqh`,
                  "--spin": `${c.spin}deg`,
                  "--delay": `${c.delay}s`,
                } as CSSProperties
              }
            >
              <span className={styles.capY}>
                <span className={styles.capSpin}>
                  <Mortarboard />
                </span>
              </span>
            </span>
          ))}
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-4 lg:pb-6 lg:pl-28 lg:pr-8">
          <div className="flex items-center gap-3">
            <div className="flex flex-1 gap-1.5">
              {SLIDES.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => show(i)}
                  className="group flex-1 py-4 lg:py-2.5 focus-visible:outline-2 focus-visible:outline-(--brand)"
                  aria-label={`Show photo ${i + 1}: ${s.label}`}
                  aria-current={i === active}
                >
                  <span className="block h-[3px] overflow-hidden rounded-full bg-white/35 group-hover:bg-white/60">
                    {i === active ? (
                      // The bar is the slideshow timer: when it fills, advance.
                      <span
                        className={styles.progress}
                        onAnimationEnd={() => show((i + 1) % SLIDES.length)}
                      />
                    ) : null}
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className={`${styles.pauseButton} grid h-11 w-11 shrink-0 lg:h-9 lg:w-9 place-items-center rounded-full bg-[#0f1b2d]/60 ring-1 ring-white/30 backdrop-blur-sm hover:bg-[#0f1b2d]/85 focus-visible:outline-2 focus-visible:outline-(--brand)`}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            >
              {paused ? <FiPlay aria-hidden /> : <FiPause aria-hidden />}
            </button>
          </div>
        </div>
      </div>

      {/* Copy */}
      <div className="pointer-events-none relative mx-auto flex max-w-7xl items-center px-4 pb-12 pt-5 lg:min-h-[clamp(640px,calc(100svh-128px),760px)] lg:py-16">
        <div className="pointer-events-auto flex w-full flex-col lg:block lg:w-[48%]">
          <h1
            id="hero-title"
            className={`${styles.rise} text-[28px] font-bold leading-[1.12] tracking-tight text-balance min-[360px]:text-[32px] sm:text-5xl lg:text-[52px] lg:leading-[1.08]`}
          >
            Build <span className="whitespace-nowrap">Career-Ready</span> Skills
            in Singapore with{" "}
            <span className="whitespace-nowrap">hands-on,</span>{" "}
            <span className="whitespace-nowrap">instructor-led</span> courses.
          </h1>

          <p
            className={`${styles.rise} order-1 mt-6 max-w-xl text-base leading-relaxed text-slate-300`}
            style={{ animationDelay: "0.12s" }}
          >
            Practical, job-focused certificate courses in nursing aide,
            caregiving, healthcare administration, barista arts, air-conditioning &amp; HVAC
            maintenance, electrical wiring, and beauty, hair &amp; cosmetics — taught at our Beach Road
            campus at The Plaza, minutes from Nicoll Highway and Bugis MRT, with
            flexible e-learning options.
          </p>

          <div
            className={`${styles.rise} mt-6 flex flex-wrap gap-3 lg:mt-8`}
            style={{ animationDelay: "0.22s" }}
          >
            <a
              href="#courses"
              className="inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-xl bg-(--brand) px-5 sm:flex-none sm:px-7 py-3.5 text-sm font-semibold text-[#0f1b2d] shadow-lg shadow-[#faa426]/25 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Courses
            </a>
            <a
              href="#visit"
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 sm:flex-none sm:px-6 py-3.5 text-sm font-semibold ring-1 ring-white/30 transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
            >
              <FiMapPin className="h-4 w-4 text-(--brand)" aria-hidden />
              Visit our campus
            </a>
          </div>

          <dl
            className={`${styles.rise} order-2 mt-10 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-white/15 pt-6 sm:grid-cols-4`}
            style={{ animationDelay: "0.32s" }}
          >
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-0.5 text-xs leading-snug text-slate-400">
                  {s.label}
                </dt>
                <dd className="text-2xl font-semibold text-(--brand)">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
