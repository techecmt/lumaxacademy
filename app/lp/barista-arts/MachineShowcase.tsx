import Image from "next/image";
import type { CSSProperties } from "react";
import { FiCheck } from "react-icons/fi";

const points = [
  {
    title: "Pull your own shots",
    detail: "Dial in grind, dose and extraction time until the espresso tastes balanced.",
  },
  {
    title: "Steam your own milk",
    detail: "Use the steam wand to make the silky microfoam that latte art needs.",
  },
  {
    title: "Read the machine",
    detail: "Watch pressure and timing the way working café baristas do.",
  },
];

/**
 * Steam sources, as percentages of the machine image (896 × 1120).
 * `x`/`y` mark the rim of each espresso cup; wisps rise from there.
 */
const cupSteam: { x: number; y: number; delay: number; sway: string }[] = [
  { x: 40, y: 62.5, delay: 0, sway: "8%" },
  { x: 40.5, y: 62.5, delay: 1.9, sway: "-10%" },
  { x: 39.5, y: 62.5, delay: 3.7, sway: "6%" },
  { x: 71, y: 61.5, delay: 0.9, sway: "-8%" },
  { x: 71.5, y: 61.5, delay: 2.8, sway: "10%" },
  { x: 70.5, y: 61.5, delay: 4.6, sway: "-6%" },
];

export default function MachineShowcase() {
  return (
    <section
      aria-labelledby="machine-heading"
      className="relative isolate overflow-hidden bg-[#1c0d06] py-16 text-[#fbf5ee] sm:py-24"
    >
      {/* Warm spotlight behind the machine */}
      <div
        aria-hidden
        className="pointer-events-none absolute -z-10 right-[-10%] top-1/2 h-[42rem] w-[42rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(250,164,38,0.22),rgba(201,82,15,0.08)_45%,transparent_70%)] max-lg:left-1/2 max-lg:right-auto max-lg:top-auto max-lg:bottom-[-12rem] max-lg:-translate-x-1/2 max-lg:translate-y-0"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
        <div className="max-w-xl">
          <div className="text-[13px] font-semibold tracking-widest text-(--brand)">
            ON THE BAR
          </div>
          <h2
            id="machine-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.08]"
          >
            Train on a real commercial espresso machine
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#fbf5ee]/70 sm:text-lg">
            Classes run on café-grade equipment, not home machines. You work the
            machine yourself in every session, so the bar feels familiar on
            your first day at work.
          </p>

          <ul className="mt-8 space-y-5">
            {points.map((p) => (
              <li key={p.title} className="flex gap-4">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-(--brand) text-[#1c0d06]">
                  <FiCheck className="h-4 w-4" strokeWidth={3} aria-hidden />
                </span>
                <div>
                  <div className="text-base font-bold">{p.title}</div>
                  <p className="mt-1 text-sm leading-relaxed text-[#fbf5ee]/65">
                    {p.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[26rem] sm:max-w-[30rem] lg:max-w-[34rem]">
          <div className="relative aspect-[896/1120]">
            <Image
              src="/barista_images/machine/espresso-machine.webp"
              alt="A stainless steel commercial espresso machine with two espresso cups under the group heads"
              fill
              sizes="(min-width: 1024px) 34rem, (min-width: 640px) 30rem, 90vw"
              className="object-contain drop-shadow-[0_40px_45px_rgba(0,0,0,0.55)]"
            />

            {/* Steam rising from both cups */}
            <div aria-hidden className="pointer-events-none absolute inset-0">
              {cupSteam.map((s, i) => (
                <span
                  key={i}
                  className="steam-wisp"
                  style={
                    {
                      left: `${s.x}%`,
                      bottom: `${100 - s.y}%`,
                      animationDelay: `${s.delay}s`,
                      "--sway": s.sway,
                    } as CSSProperties
                  }
                />
              ))}
              {/* An occasional purge from the right steam wand */}
              <span className="steam-puff" style={{ left: "95.5%", bottom: "34%" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
