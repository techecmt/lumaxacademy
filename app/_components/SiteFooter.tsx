import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FiArrowUp, FiMail, FiMapPin } from "react-icons/fi";
import { SiTiktok, SiYoutube } from "react-icons/si";
import { departments } from "../data/contact";

type FooterProps = {
  className?: string;
  /**
   * Colour of the section sitting directly above the footer. The wave band is
   * painted in this tone so the waves read as the footer rising out of that
   * section. Pages whose last section is bg-(--surface-2) pass "cream".
   */
  topTone?: "white" | "cream";
};

// One wave tile is 1440 wide; the path draws it twice (2880) so a -50% shift loops seamlessly.
const WAVE_PATH = `M0,62 q90,-46 180,0 ${"t180,0 ".repeat(15)}V120 H0 Z`;

const NAVY = "#193764";

const socials: { label: string; href: string; icon: IconType }[] = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61589531251092", icon: FaFacebookF },
  { label: "Instagram", href: "https://www.instagram.com/lumax.academy/", icon: FaInstagram },
  { label: "TikTok", href: "https://www.tiktok.com/@lumax.academy4", icon: SiTiktok },
  { label: "YouTube", href: "https://www.youtube.com/@LumaxAcademy", icon: SiYoutube },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Student Affairs", href: "/student-affairs" },
  { label: "All Courses", href: "/courses" },
  { label: "Register", href: "/register" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const courseLinks = [
  { label: "Nursing Aide Course", href: "/courses/advanced-certificate-in-nursing-aide" },
  {
    label: "Caregiver Course (Elderly, Autism & Child Care)",
    href: "/courses/advanced-certificate-in-professional-caregiving",
  },
  { label: "Healthcare Administration Course", href: "/courses/hospital-healthcare-administration" },
  { label: "Barista Course", href: "/courses/barista-arts" },
  {
    label: "Aircon & HVAC Course",
    href: "/courses/advanced-certificate-in-air-conditioning-installation-maintenance",
  },
  {
    label: "Beauty, Hair & Makeup Course",
    href: "/courses/certificate-in-beauty-hair-cosmetics",
  },
  {
    label: "Electrical Wiring Course",
    href: "/courses/certificate-in-building-electrical-installation-wiring",
  },
  { label: "All Courses in Singapore", href: "/courses" },
];

const contactItems = [
  {
    icon: FiMail,
    title: "Email us",
    text: "info@lumaxacademy.com.sg",
    href: "mailto:info@lumaxacademy.com.sg",
  },
  {
    icon: FiMapPin,
    title: "Visit us",
    text: "7500A Beach Rd, #01-308 The Plaza, Singapore 199591",
    href: "https://www.google.com/maps/search/?api=1&query=7500A%20Beach%20Rd%20%2301-308%20THE%20PLAZA%20Singapore%20199591",
  },
];

const linkClass =
  "rounded-sm text-white/70 underline decoration-[#faa426]/0 decoration-2 underline-offset-[6px] transition-colors hover:text-white hover:decoration-[#faa426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#faa426]";

function ColumnHeading({ children }: { children: ReactNode }) {
  return <h2 className="text-base font-semibold text-white">{children}</h2>;
}

export default function SiteFooter({ className, topTone = "white" }: FooterProps) {
  return (
    <footer
      className={["relative overflow-hidden pt-16 text-white sm:pt-[104px]", className].join(" ")}
    >
      {/* Wave divider: rises out of the section above, amber edge into navy. */}
      <div
        aria-hidden
        className={[
          "pointer-events-none absolute inset-x-0 top-0 h-16 overflow-hidden sm:h-[104px]",
          topTone === "cream" ? "bg-[#fff7e8]" : "bg-white",
        ].join(" ")}
      >
        <svg className="footer-wave footer-wave-back h-full" viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d={WAVE_PATH} fill="#faa426" fillOpacity="0.3" />
        </svg>
        <svg className="footer-wave footer-wave-mid h-[78%]" viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d={WAVE_PATH} fill="#faa426" />
        </svg>
        <svg className="footer-wave footer-wave-front h-[54%]" viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d={WAVE_PATH} fill={NAVY} />
        </svg>
      </div>

      {/* Navy body, starting below the wave band so the front wave merges into it. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 top-16 overflow-hidden bg-linear-to-b from-[#193764] to-[#10254a] sm:top-[104px]"
      >
        <div className="footer-orb-a absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#faa426]/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-14">
        {/* Brand row: the logo is the one loud thing in the footer. */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
            <Link
              href="/"
              aria-label="Lumax Academy home"
              className="inline-block w-fit rounded-2xl bg-white px-6 py-5 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)] ring-1 ring-white/20 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#faa426]"
            >
              <Image
                src="/lumax_logo_footer.jpg"
                alt="Lumax Academy: Learn, Lead, Succeed"
                width={1400}
                height={453}
                sizes="(min-width: 640px) 320px, 260px"
                className="h-auto w-[220px] min-[400px]:w-[260px] sm:w-[320px]"
              />
            </Link>
            <p className="max-w-xs text-[15px] leading-relaxed text-white/70">
              Practical, career-ready courses in healthcare, hospitality and
              technical trades, taught in the heart of Singapore.
            </p>
          </div>

          <div className="w-full max-w-md">
            <h2 className="text-lg font-semibold text-white">Get course updates</h2>
            <p className="mt-1 text-sm text-white/60">
              New intakes, admission news and learning resources. No spam.
            </p>
            <form className="mt-4 flex rounded-full bg-white/[0.08] p-1.5 ring-1 ring-white/15 focus-within:ring-[#faa426]">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder="you@example.com"
                className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/40"
              />
              <button
                type="submit"
                className="h-11 shrink-0 rounded-full bg-[#faa426] px-6 text-sm font-semibold text-[#193764] transition hover:bg-[#ffb84d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 h-px bg-white/10" />

        {/* Link columns */}
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1.1fr] lg:gap-16">
          <div>
            <ColumnHeading>Reach us</ColumnHeading>
            <ul className="mt-5 space-y-5">
              {contactItems.map((item) => (
                <li key={item.title}>
                  <a
                    href={item.href}
                    className="group flex items-start gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#faa426]"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#faa426]/15 text-[#faa426] transition-colors group-hover:bg-[#faa426] group-hover:text-[#193764]">
                      <item.icon className="h-[18px] w-[18px]" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-xs text-white/50">{item.title}</span>
                      <span className="mt-0.5 block max-w-[17rem] text-[15px] font-medium leading-snug text-white">
                        {item.text}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Company">
            <ColumnHeading>Company</ColumnHeading>
            <ul className="mt-5 space-y-3 text-[15px]">
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Courses">
            <ColumnHeading>Courses</ColumnHeading>
            <ul className="mt-5 space-y-3 text-[15px]">
              {courseLinks.map((x) => (
                <li key={x.label}>
                  <Link href={x.href} className={linkClass}>
                    {x.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Departments: one panel, three columns, WhatsApp numbers up front. */}
        <section aria-labelledby="footer-departments" className="mt-14">
          <h2 id="footer-departments" className="text-base font-semibold text-white">
            Talk to the right team on WhatsApp
          </h2>
          <div className="mt-5 grid overflow-hidden rounded-3xl bg-white/[0.04] ring-1 ring-white/10 md:grid-cols-3 md:divide-x md:divide-white/10 max-md:divide-y max-md:divide-white/10">
            {departments.map((dept) => (
              <div key={dept.title} className="p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#faa426] text-[#193764]">
                    <dept.icon className="h-4 w-4" aria-hidden />
                  </span>
                  <h3 className="text-[15px] font-semibold leading-snug text-white">{dept.title}</h3>
                </div>

                <div className="mt-4 space-y-2">
                  {dept.phones.map((phone) => (
                    <div key={phone.name ?? phone.numbers[0]?.href}>
                      {phone.name ? (
                        <span className="block text-xs text-white/50">{phone.name}</span>
                      ) : null}
                      <span className="mt-1 flex flex-wrap gap-2">
                        {phone.numbers.map((num) => (
                          <a
                            key={num.href}
                            href={num.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-3.5 py-1.5 text-sm font-semibold tabular-nums text-white ring-1 ring-white/10 transition hover:bg-[#25d366] hover:text-[#0b3d1f] hover:ring-[#25d366] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#faa426]"
                          >
                            <FaWhatsapp className="h-4 w-4" aria-hidden />
                            {num.display}
                          </a>
                        ))}
                      </span>
                    </div>
                  ))}
                </div>

                <ul className="mt-5 space-y-1.5 text-[13px] leading-relaxed text-white/60">
                  {dept.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-[9px] h-px w-2.5 shrink-0 bg-[#faa426]" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12 flex flex-col gap-5 border-t border-white/10 py-7 pr-0 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between sm:pr-16">
          <p>© {new Date().getFullYear()} Lumax Academy. All rights reserved.</p>
          <div className="flex items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full text-white/70 ring-1 ring-white/15 transition hover:bg-[#faa426] hover:text-[#193764] hover:ring-[#faa426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#faa426]"
                aria-label={`Lumax Academy on ${s.label}`}
              >
                <s.icon className="h-4 w-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#"
        className="absolute bottom-0 right-4 z-10 grid h-12 w-12 place-items-center rounded-t-2xl bg-[#faa426] text-[#193764] shadow-lg transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-8"
        aria-label="Back to top"
      >
        <FiArrowUp className="h-5 w-5" aria-hidden />
      </a>
    </footer>
  );
}
