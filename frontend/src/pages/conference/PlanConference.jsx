import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Check,
  Megaphone,
  Users,
} from "lucide-react";

const planningServices = [
  {
    icon: CalendarCheck,
    title: "Event Management",
    description:
      "We help select a venue, build the programme and coordinate on-site logistics, from registration to the closing session.",
  },
  {
    icon: Megaphone,
    title: "Marketing & Promotion",
    description:
      "We prepare calls for papers, speaker announcements and registration reminders for the research communities you want to reach.",
  },
  {
    icon: Users,
    title: "Speakers & Sponsors",
    description:
      "We manage invitations, confirm speaker schedules and coordinate sponsor requirements with your organising committee.",
  },
  {
    icon: BookOpen,
    title: "Conference Proceedings",
    description:
      "We coordinate peer review and help authors prepare accepted papers for publication. Each database decides which proceedings it indexes.",
  },
];

const planningDetails = [
  "Conference theme and intended audience",
  "Preferred dates, location and event format",
  "Expected attendance and publication plans",
];

export default function PlanConferencePage() {
  return (
    <div className="bg-white text-[#0E353B]">
      {/* ================= HERO SECTION ================= */}

      <section className="relative isolate flex min-h-[380px] items-center justify-center overflow-hidden bg-[#062B30] md:min-h-[420px]">
        {/* Background Image */}

        <img
          src="/photo-1540575467063-178a50c2df87.jpg"
          alt="Conference audience"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />

        {/* Background Overlay */}

        <div className="absolute inset-0 -z-10 bg-[#062B30]/70" />

        {/* Hero Content */}

        <div className="relative z-10 mx-auto w-full min-w-0 max-w-5xl px-5 py-12 text-center sm:py-16 md:py-20">
          <h1 className="text-balance text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
            Plan Your Next <span className="text-[#86E8CC]">Conference</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/90 md:text-[17px] md:leading-8">
            Partner with Cybrix to organise a scientific conference, from the
            first call for papers to the publication of proceedings.
          </p>

          {/* CTA Buttons */}

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link
              to="/contact-us"
              className="group inline-flex min-h-[44px] w-fit max-w-full text-center items-center justify-center gap-2 rounded-lg bg-[#86E8CC] px-4 py-3 text-sm font-semibold text-[#082F32] transition-all duration-300 motion-safe:hover:-translate-y-1 hover:bg-white sm:px-6"
            >
              Discuss Your Conference
              <ArrowRight
                size={18}
                className="shrink-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
              />
            </Link>

            <a
              href="#planning-services"
              className="inline-flex min-h-[44px] w-fit max-w-full text-center items-center justify-center rounded-lg border border-white/70 px-4 py-3 text-sm font-semibold text-white transition-all duration-300 motion-safe:hover:-translate-y-1 hover:bg-white hover:text-[#0E353B] sm:px-6"
            >
              Explore Services
            </a>
          </div>
        </div>
      </section>

      {/* Partnership */}
      <section className="mx-auto grid max-w-7xl items-stretch gap-7 px-5 py-10 sm:gap-10 sm:px-8 sm:py-14 lg:grid-cols-2 lg:gap-12 lg:py-20">
        <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[360px]">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-2/3 w-2/3 rounded-bl-[3rem] bg-[#BDEBDD]"
          />
          <div className="absolute bottom-3 left-3 right-0 top-0 overflow-hidden rounded-xl rounded-bl-[2.5rem]">
            <img
              src="/plan-conference.png"
              onError={(event) => {
                const image = event.currentTarget;
                if (image.getAttribute("src") === "/plan-conference.png") {
                  image.src = "/photo-1517048676732-d65bc937f952.jpg";
                }
              }}
              alt="Colleagues reviewing planning documents around a table"
              loading="lazy"
              className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-105"
            />
          </div>
        </div>

        <div className="min-w-0 lg:py-4">
          <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#087568]">
            <span aria-hidden="true" className="h-0.5 w-9 bg-[#087568]" />
            Working with Cybrix
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            A plan for <span className="text-[#087568]">your conference</span>
          </h2>
          <p className="mt-5 leading-7 text-slate-600">
            Your committee sets the academic direction. We help turn those goals
            into a schedule for submissions, peer review, speaker invitations
            and event logistics.
          </p>
          <h3 className="mt-6 text-lg font-bold">
            What to share in your enquiry
          </h3>
          <ul className="mt-4 space-y-3">
            {planningDetails.map((detail) => (
              <li
                key={detail}
                className="flex items-start gap-3 text-slate-700"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#DDF6ED] text-[#07695C]">
                  <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                </span>
                {detail}
              </li>
            ))}
          </ul>
          <Link
            to="/conference/past-conferences"
            className="mt-7 inline-flex items-center gap-2 font-semibold text-[#07695C] underline-offset-4 hover:underline"
          >
            View past conferences <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Planning services */}
      <section
        id="planning-services"
        className="scroll-mt-32 bg-[#EFF9F6] px-5 py-10 sm:px-8 lg:py-14"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-balance text-3xl text-center font-bold tracking-tight sm:text-4xl">
            Conference <span className="text-[#087568]">Planning Services</span>
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {planningServices.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="group flex min-w-0 flex-col gap-4 rounded-2xl border border-[#D4E9E3] bg-white p-5 transition-colors hover:border-[#80CBBB] sm:flex-row sm:p-6 md:flex-col lg:flex-row xl:p-8"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[#E3F6F0] text-[#087568] transition-colors group-hover:bg-[#087568] group-hover:text-white">
                  <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold">{title}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{description}</p>
                </div>
              </article>
            ))}
          </div>

          {/* ================= CTA SECTION ================= */}

          <div className="relative mt-8 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0E353B] via-[#10504F] to-[#087568] px-4 py-7 sm:px-8 lg:px-10 lg:py-9">
            {/* Decorative Circles */}

            <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-white/10" />

            <div className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full border border-white/10" />

            <div className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-white/5" />

            {/* CTA Content */}

            <div className="relative z-10 flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
              {/* Left Content */}

              <div className="flex min-w-0 flex-col items-center gap-4 lg:flex-row lg:gap-5">
                {/* Icon */}

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/[0.15] bg-white/10">
                  <CalendarCheck
                    className="h-8 w-8 text-[#86E8CC]"
                    strokeWidth={1.7}
                  />
                </div>

                {/* Text */}

                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#86E8CC]">
                    Let's Plan Together
                  </p>

                  <h2 className="text-2xl font-bold leading-tight text-white md:text-3xl">
                    Ready to Plan Your{" "}
                    <span className="text-[#86E8CC]">Conference?</span>
                  </h2>

                  <p className="mt-3 max-w-xl text-sm leading-6 text-white/[0.85] md:text-base md:leading-7">
                    Whether you have a complete proposal or just an idea, our
                    team can help you plan your next academic conference.
                  </p>
                </div>
              </div>

              {/* CTA Button */}

              <Link
                to="/contact-us"
                className="group inline-flex min-h-[44px] w-fit max-w-full text-center shrink-0 items-center justify-center gap-2 rounded-lg bg-[#86E8CC] px-4 py-3 text-sm font-semibold text-[#0E353B] shadow-lg transition-all duration-300 motion-safe:hover:-translate-y-1 hover:bg-white hover:shadow-xl sm:px-6"
              >
                Discuss Your Conference
                <ArrowRight
                  size={18}
                  className="shrink-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
