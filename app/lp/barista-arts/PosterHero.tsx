import Image from "next/image";
import { Montserrat, Sacramento } from "next/font/google";
import type { IconType } from "react-icons";
import {
  FaHandHoldingUsd,
  FaRegCalendarAlt,
  FaStopwatch,
  FaWhatsapp,
} from "react-icons/fa";
import { FiArrowRight, FiCoffee, FiSlash } from "react-icons/fi";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["700", "900"] });
const sacramento = Sacramento({ subsets: ["latin"], weight: "400" });

/** The box beside the buttons. Put the exact start date here once confirmed. */
const BATCH = { label: "Now enrolling", value: "2027 intakes" };

const facts: { label: string; value: string; icon: IconType }[] = [
  { label: "Duration", value: "3 months", icon: FaStopwatch },
  { label: "Classes", value: "Sat / Sun", icon: FaRegCalendarAlt },
  { label: "Payment", value: "Pay monthly", icon: FaHandHoldingUsd },
];

const brown = "bg-linear-to-b from-[#5a2a13] to-[#2b1207]";

function PriceSeal({ price, className }: { price: string; className: string }) {
  return (
    <svg
      viewBox="0 0 260 250"
      role="img"
      aria-label={`Special offer: ${price} monthly only`}
      className={`${montserrat.className} ${className}`}
    >
      <defs>
        <linearGradient id="seal-brown" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a431d" />
          <stop offset="1" stopColor="#4a1f0c" />
        </linearGradient>
        <linearGradient id="seal-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffc65a" />
          <stop offset="1" stopColor="#e9961b" />
        </linearGradient>
        <path id="seal-arc" d="M 37 92 A 100 100 0 0 1 223 92" />
      </defs>
      <circle cx="130" cy="128" r="112" fill="#fffaf3" />
      <circle cx="130" cy="128" r="105" fill="url(#seal-gold)" />
      <circle cx="130" cy="128" r="97" fill="url(#seal-brown)" />
      {/* Cream band that carries the curved words */}
      <path
        d="M 37 92 A 100 100 0 0 1 223 92"
        fill="none"
        stroke="#fffaf3"
        strokeWidth="36"
      />
      <text fill="#3a180a" fontSize="20" fontWeight="900" letterSpacing="1.5" dy="7">
        <textPath href="#seal-arc" startOffset="50%" textAnchor="middle">
          SPECIAL OFFER
        </textPath>
      </text>
      <g fill="#fff" textAnchor="middle">
        <text x="130" y="100" fontSize="22" fontWeight="700" letterSpacing="1">
          MONTHLY
        </text>
        <text x="130" y="160" fontSize="58" fontWeight="900" letterSpacing="-2">
          {price}
        </text>
      </g>
      <path d="M 4 186 L 40 178 L 40 222 L 4 230 L 18 208 Z" fill="#c97a10" />
      <path d="M 256 186 L 220 178 L 220 222 L 256 230 L 242 208 Z" fill="#c97a10" />
      <rect x="26" y="176" width="208" height="42" rx="3" fill="url(#seal-gold)" />
      <text
        x="130"
        y="206"
        textAnchor="middle"
        fill="#3a180a"
        fontSize="26"
        fontWeight="900"
        letterSpacing="2"
      >
        ONLY
      </text>
    </svg>
  );
}

export default function PosterHero({
  monthlyPrice,
  whatsappHref,
}: {
  monthlyPrice: string;
  whatsappHref: string;
}) {
  return (
    <section
      id="poster-hero"
      className="relative isolate overflow-hidden bg-[#fbf5ee] text-[#3a180a]"
    >
      {/* Dark base the facts strip sits across, as on the poster */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-16 bg-[#0c1a30] lg:h-14"
      />

      <div className="mx-auto flex max-w-7xl flex-col px-4 pb-6 pt-7 lg:min-h-[690px] xl:min-h-[740px] lg:pb-5 lg:pt-8 2xl:min-h-[830px]">
        <div className="lg:max-w-[50%]">
          <p
            className={`${sacramento.className} flex items-center gap-3 text-[40px] leading-none text-[#c9520f] max-[359px]:text-[32px] [-webkit-text-stroke:0.7px_currentColor] sm:text-5xl`}
          >
            Brew Your Future
            <FiCoffee className="h-8 w-8 text-[#3a180a]" aria-hidden />
          </p>

          <h1 className={`${montserrat.className} mt-3 font-black`}>
            <span
              className={`inline-block rounded-full ${brown} px-6 py-2 text-xl font-bold text-white shadow-md shadow-[#3a180a]/25 sm:px-8 sm:text-3xl`}
            >
              Certificate in
            </span>{" "}
            <span className="mt-2 block bg-linear-to-b from-[#9a4a1c] via-[#5a2a13] to-[#2b1207] bg-clip-text pr-2 text-[clamp(3.1rem,16.5vw,6.75rem)] uppercase leading-[0.92] tracking-[-0.015em] text-transparent lg:text-[clamp(5rem,7.8vw,7.25rem)] 2xl:text-[8.25rem]">
              Barista
              <br />
              Arts
            </span>
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <p
              className={`rounded-full border-2 border-[#e0a243] ${brown} px-5 py-1.5 text-base font-bold text-white sm:text-lg`}
            >
              Theory &amp; Practical
            </p>
            <p className="inline-flex items-center gap-2 rounded-full border-2 border-red-700 bg-white px-4 py-1.5 text-base font-extrabold text-red-700 sm:text-lg">
              <FiSlash className="h-5 w-5 shrink-0" strokeWidth={3} aria-hidden />
              No SkillsFuture Credit
            </p>
          </div>
        </div>

        {/* Photo: in the flow on phones, filling the right side on desktop */}
        <div className="relative -mx-4 mt-5 lg:absolute lg:right-0 lg:top-0 lg:-z-10 lg:mx-0 lg:mt-0 lg:w-[min(46vw,630px)] 2xl:w-[740px]">
          <Image
            src="/heroimages/barista-poster-hero.webp"
            alt="A barista in a black apron pours latte art while two trainees work beside him"
            width={724}
            height={716}
            priority
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="h-auto w-full"
          />
          {/* Gold edge, drawn on the same curve the photo is cut to */}
          <svg
            viewBox="0 0 724 716"
            aria-hidden
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient id="edge-gold" gradientUnits="userSpaceOnUse" x1="0" x2="90">
                <stop offset="0" stopColor="#e0a243" stopOpacity="0" />
                <stop offset="1" stopColor="#e0a243" />
              </linearGradient>
            </defs>
            <path
              d="M 0 588 Q 200 703 724 715"
              fill="none"
              stroke="url(#edge-gold)"
              strokeWidth="11"
            />
          </svg>
          <PriceSeal
            price={monthlyPrice}
            className="absolute -bottom-10 right-3 w-40 drop-shadow-xl sm:w-52 lg:-bottom-14 lg:right-[12%] lg:w-[min(17vw,240px)]"
          />
        </div>

        <p className="mt-14 text-lg leading-relaxed text-[#4a2a1a] sm:mt-6 sm:max-w-[58%] lg:mt-5 lg:max-w-[440px]">
          Master the art of coffee making from experts and turn your passion into
          a <strong className="font-extrabold text-[#3a180a]">profession.</strong>
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4 rounded-2xl border-2 border-[#e0a243] bg-[#fff6e3] px-5 py-3">
            <FaRegCalendarAlt className="h-9 w-9 shrink-0 text-[#5a2a13]" aria-hidden />
            <p className="leading-tight">
              <span className="block text-sm font-semibold">{BATCH.label}</span>
              <span className={`${montserrat.className} block text-2xl font-black`}>
                {BATCH.value}
              </span>
            </p>
          </div>
          <a
            href="#enquire"
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-(--brand) px-6 text-base font-bold text-[#3a180a] shadow-lg shadow-[#faa426]/30 transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3a180a] active:translate-y-px"
          >
            Enquire now
            <FiArrowRight className="h-5 w-5" aria-hidden />
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border-2 border-[#3a180a]/25 bg-white px-5 text-base font-bold text-[#3a180a] transition hover:border-[#3a180a]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3a180a] active:translate-y-px"
          >
            <FaWhatsapp className="h-5 w-5 text-[#1f9d55]" aria-hidden />
            WhatsApp
          </a>
        </div>

        <dl className="mt-6 grid lg:mt-auto gap-4 rounded-3xl bg-white px-5 py-4 shadow-xl shadow-[#3a180a]/15 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#3a180a]/20 lg:w-[66%] xl:w-[60%]">
          {facts.map((f) => (
            <div key={f.label} className="flex items-center gap-3.5 sm:px-5 sm:first:pl-1 lg:gap-3 lg:px-4">
              <span
                className={`grid h-13 w-13 shrink-0 place-items-center rounded-full ${brown} text-white`}
              >
                <f.icon className="h-6 w-6" aria-hidden />
              </span>
              <div className="leading-tight">
                <dt className="text-sm text-[#6b4a39]">{f.label}</dt>
                <dd className="mt-0.5 whitespace-nowrap text-lg font-bold lg:text-base xl:text-lg">{f.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
