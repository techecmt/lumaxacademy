import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiClock, FiLayers } from "react-icons/fi";
import JsonLd from "../_components/JsonLd";
import SiteFooter from "../_components/SiteFooter";
import SiteHeader from "../_components/SiteHeader";
import { courseRegistrationUrl, registrableCourses } from "../data/registration";
import { breadcrumbJsonLd } from "../data/seo";

export const metadata: Metadata = {
  title: "Course Registration",
  description:
    "Register for Lumax Academy certificate courses in Singapore — nursing aide, professional caregiving, barista arts, hospital and healthcare administration, air-conditioning installation, electrical installation and wiring, and beauty, hair and cosmetics.",
  alternates: { canonical: "/register" },
  openGraph: {
    url: "/register",
    title: "Course Registration | Lumax Academy",
    description:
      "Choose a certificate course and complete your registration for the next intake at Lumax Academy, Beach Road, Singapore.",
  },
};

const prepareItems = [
  {
    title: "NRIC, FIN, or passport",
    text: "A clear photo or scan of your NRIC or FIN (front and back), or your passport information page.",
  },
  {
    title: "Qualification or CV",
    text: "Your highest educational certificate, or your latest resume.",
  },
  {
    title: "Recent photo",
    text: "A passport-sized photograph taken within the last 6 months.",
  },
  {
    title: "Email and mobile number",
    text: "You will need access to both to verify your registration.",
  },
];

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Register", path: "/register" },
        ])}
      />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-80 focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main">
        <section className="relative overflow-hidden bg-linear-to-b from-[#fff7e8] via-white to-white">
          <div className="absolute inset-0">
            <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-(--brand)/15 blur-3xl" />
            <div className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-(--brand-2)/15 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-12 sm:pb-14 sm:pt-16">
            <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Link href="/" className="hover:text-slate-900">
                Home
              </Link>
              <span aria-hidden>/</span>
              <span className="text-(--brand)">Register</span>
            </nav>

            <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Register for a{" "}
              <span className="text-(--brand)">certificate course</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Choose your programme below to open its registration form, select
              an intake, and submit your details.
            </p>
          </div>
        </section>

        <section className="pb-6">
          <div className="mx-auto max-w-7xl px-4">
            <div className="rounded-3xl border border-[#faa426]/30 bg-[#fff7e8] p-6 sm:p-8">
              <h2 className="text-lg font-extrabold text-[#193764] sm:text-xl">
                Have these ready before you start
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {prepareItems.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#faa426]/25 bg-white p-4"
                  >
                    <div className="text-sm font-extrabold text-[#193764]">
                      {item.title}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Select a course
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {registrableCourses.map((course) => (
                <article
                  key={course.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-(--border) bg-white shadow-[0_18px_70px_-65px_rgba(2,6,23,0.55)]"
                >
                  <div className="relative h-52 overflow-hidden bg-slate-100 sm:h-56">
                    <Image
                      alt={course.title}
                      src={course.image}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold leading-snug text-slate-900">
                      <Link href={`/courses/${course.id}`} className="hover:text-(--brand)">
                        {course.title}
                      </Link>
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-(--surface-2) px-3 py-1">
                        <FiLayers className="h-3.5 w-3.5 text-(--brand)" aria-hidden />
                        {course.moduleCount} {course.moduleCount === 1 ? "module" : "modules"}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-(--surface-2) px-3 py-1">
                        <FiClock className="h-3.5 w-3.5 text-(--brand)" aria-hidden />
                        {course.hours}
                      </span>
                    </div>
                    <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
                      <a
                        href={courseRegistrationUrl(course)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-xl bg-(--brand) px-5 py-2.5 text-sm font-semibold text-[#193764] shadow-sm shadow-[#faa426]/25 hover:brightness-110"
                      >
                        Register now
                        <FiArrowRight className="ml-2 h-4 w-4" aria-hidden />
                      </a>
                      <Link
                        href={`/courses/${course.id}`}
                        className="inline-flex items-center justify-center rounded-xl border border-(--border) bg-white px-5 py-2.5 text-sm font-semibold text-[#193764] hover:bg-[#fff7e8]"
                      >
                        Course details
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-8 max-w-2xl text-sm leading-relaxed text-slate-600">
              Prefer to ask a question first?{" "}
              <Link href="/contact" className="font-semibold text-[#193764] hover:text-(--brand)">
                Send an enquiry
              </Link>{" "}
              and the team will reply within 24 hours.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
