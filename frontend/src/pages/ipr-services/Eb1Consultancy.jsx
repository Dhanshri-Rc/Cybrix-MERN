import { useEffect, useRef } from "react";
import Image from "@/compat/image";
import Link from "@/compat/link";

import {
  ArrowRight,
  UserCheck,
  Star,
  Trophy,
  Globe,
  ShieldCheck,
  FileCheck,
  Briefcase,
} from "lucide-react";


// EB-1 VISA CATEGORIES

const eb1Criteria = [
  {
    icon: Trophy,
    title: "Extraordinary Ability (EB-1A)",
    description:
      "For individuals with extraordinary ability in the sciences, arts, education, business, or athletics through sustained national or international acclaim.",
  },
  {
    icon: UserCheck,
    title: "Outstanding Professors & Researchers (EB-1B)",
    description:
      "For outstanding professors and researchers with at least three years of experience in teaching or research in a particular academic area.",
  },
  {
    icon: Star,
    title: "Multinational Manager or Executive (EB-1C)",
    description:
      "For certain multinational executives and managers who have been employed for at least one of the three preceding years by the overseas affiliate, parent, subsidiary, or branch of the U.S. employer.",
  },
];


export default function EB1ConsultancyPage() {

  const pageRef = useRef(null);


  // SMOOTH SCROLL ANIMATION

  useEffect(() => {

    const page = pageRef.current;

    if (!page || !("IntersectionObserver" in window)) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const elements = page.querySelectorAll("[data-eb1-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("eb1-visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.1,
      }
    );

    elements.forEach((element) => {

      element.classList.add("eb1-pending");

      observer.observe(element);

    });

    return () => {

      observer.disconnect();

      elements.forEach((element) => {
        element.classList.remove("eb1-pending");
      });

    };

  }, []);


  return (

    <div
      ref={pageRef}
      className="overflow-hidden bg-white"
    >

      {/* ===================================
                    HERO SECTION
      =================================== */}

      <section
        data-hero
        className="group relative flex min-h-[340px] w-full items-center justify-center overflow-hidden bg-[#10343A] py-20 text-center text-white md:min-h-[420px] md:py-24"
      >

        {/* Background Image */}

        <div className="absolute inset-0 overflow-hidden">

          <img
            src="/photo-1556761175-5973dc0f32e7.jpg"
            alt="Professional visa consultancy and business meeting"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ease-out motion-safe:group-hover:scale-105"
          />

        </div>


        {/* Hero Overlay */}

        <div className="absolute inset-0 bg-gradient-to-r from-[#092F35]/85 via-[#092F35]/70 to-[#092F35]/65" />


        {/* Hero Content */}

        <div className="container relative z-10 mx-auto px-5 md:px-6">

          <div className="eb1-hero-content mx-auto max-w-4xl">

            <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#5EEAD4] md:text-sm">

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

              Expertise · Guidance · Global Opportunities

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

            </span>


            <h1 className="mt-5 text-3xl font-bold tracking-tight !text-white sm:text-4xl md:text-5xl lg:text-6xl">

              EB-1 Visa Consultancy

            </h1>


            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/90 md:text-lg">

              Expert guidance for individuals of extraordinary
              ability seeking to achieve their American dream.
              We specialize in preparing and filing petitions
              for the EB-1 visa category.

            </p>

          </div>

        </div>

      </section>


   {/* CONSULTANCY OVERVIEW SECTION */}

<section className="w-full bg-white py-8 md:py-10">

  <div className="container mx-auto max-w-6xl px-5 md:px-6">

    <div className="grid items-center gap-6 md:grid-cols-2 lg:gap-10">

      {/* LEFT SIDE IMAGE */}

      <div data-eb1-reveal className="group relative">

        {/* Background Decoration */}

        <div className="absolute -bottom-2 -left-2 hidden h-28 w-28 rounded-xl bg-[#D1F2E8] md:block" />

        {/* Main Image */}

        <div className="relative h-[240px] w-full overflow-hidden rounded-xl shadow-md sm:h-[280px] md:h-[320px]">

          <Image
            src="/photo-1600880292203-757bb62b4baf.jpg"
            alt="Professional EB-1 visa consultancy"
            fill
            className="object-cover object-center transition-transform duration-700 ease-in-out motion-safe:group-hover:scale-105"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10343A]/10 to-transparent" />

        </div>

      </div>


      {/* RIGHT SIDE CONTENT */}

      <div
        data-eb1-reveal
        className="flex flex-col justify-center text-center md:text-left"
      >

        {/* Small Heading */}

        <div className="flex items-center justify-center gap-2 md:justify-start">

          <span className="h-[2px] w-6 bg-[#0F766E]" />

          <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">

            Your Pathway to a Green Card

          </span>

        </div>


        {/* Main Heading */}

        <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-[#10343A] lg:text-3xl">

          Navigate the EB-1 Visa with{" "}

          <span className="text-[#0F766E]">
            Confidence
          </span>

        </h2>

        <div className="mx-auto mt-3 h-[3px] w-10 rounded-full bg-[#0F766E] md:mx-0" />


        {/* Description */}

        <p className="mt-3 text-sm leading-6 text-muted-foreground">

          The EB-1 visa is a prestigious category for professionals
          at the very top of their field. The application process
          is rigorous and requires meticulous documentation of
          your achievements.

        </p>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">

          Our experienced consultants provide personalized
          support to build a compelling case that highlights
          your extraordinary abilities and meets the stringent
          USCIS criteria.

        </p>


        {/* CONSULTATION BUTTON */}

        <div className="mt-4 flex justify-center md:justify-start">

          <Link
            href="/contact-us"
            className="group/btn inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#115E59] hover:shadow-md"
          >

            Schedule a Consultation

            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />

          </Link>

        </div>

      </div>

    </div>

  </div>

</section>


 

     {/* EB-1 VISA CATEGORIES SECTION */}

<section className="w-full bg-[#F2F8F7] py-8 md:py-10">

  <div className="container mx-auto max-w-6xl px-5 md:px-6">

    {/* SECTION HEADING */}

    <div
      data-eb1-reveal
      className="mx-auto max-w-2xl text-center"
    >

      <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">

        Explore Visa Categories

      </span>

      <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#10343A] md:text-3xl">

        EB-1 Visa Categories We Serve

      </h2>

      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted-foreground">

        We provide specialized assistance for all
        subcategories of the EB-1 visa.

      </p>

      <div className="mx-auto mt-3 h-[3px] w-10 rounded-full bg-[#0F766E]" />

    </div>


    {/* CATEGORY CARDS */}

    <div className="mt-6 grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

      {eb1Criteria.map((service, index) => (

        <div
          key={service.title}
          data-eb1-reveal
          className="h-full min-w-0"
          style={{
            transitionDelay: `${index * 100}ms`,
          }}
        >

          <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#D5E5E2] bg-white p-4 shadow-sm transition-all duration-300 ease-out motion-safe:hover:-translate-y-1.5 hover:border-[#0F766E]/40 hover:shadow-lg md:p-5">


            {/* Decorative Background */}

            <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-[#0F766E]/5 transition-transform duration-500 motion-safe:group-hover:scale-150" />


            {/* CARD ICON */}

            <div className="relative mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-[#D1F2E8] text-[#0F766E] transition-all duration-300 motion-safe:group-hover:scale-105 group-hover:bg-[#0F766E] group-hover:text-white">

              <service.icon className="h-5 w-5" />

            </div>


            {/* CATEGORY TITLE */}

            <h3 className="text-base font-bold leading-6 text-[#10343A] transition-colors duration-300 group-hover:text-[#0F766E]">

              {service.title}

            </h3>


            {/* CATEGORY DESCRIPTION */}

            <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">

              {service.description}

            </p>


            {/* CARD FOOTER */}

            <div className="mt-4 border-t border-[#E5EEEC] pt-3">

              <Link
                href="/contact-us"
                className="group/link flex items-center justify-between gap-2 text-sm font-semibold text-[#0F766E] transition-colors duration-300 hover:text-[#10343A]"
              >

                Schedule a Consultation

                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover/link:translate-x-1" />

              </Link>

            </div>


            {/* ANIMATED BOTTOM BORDER */}

            <div className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-[#0D9488] transition-all duration-500 group-hover:w-full" />

          </div>

        </div>

      ))}

    </div>

  </div>

</section>


      {/* ===================================
                    CTA SECTION
      =================================== */}

    {/* CTA SECTION */}

<section className="bg-[#EDF8F5] px-4 py-5 md:px-6 md:py-6">

  <div
    data-eb1-reveal
    className="group relative mx-auto max-w-6xl overflow-hidden rounded-xl
    bg-gradient-to-r from-[#10343A] via-[#105653] to-[#08766B]
    px-5 py-5 text-white md:px-7 md:py-6 lg:px-8"
  >

    {/* DECORATIVE CIRCLES */}

    <div className="pointer-events-none absolute -right-20 -top-24
      h-64 w-64 rounded-full border border-white/10
      transition-transform duration-1000 motion-safe:group-hover:scale-110"
    />

    <div className="pointer-events-none absolute -right-12 -top-16
      h-48 w-48 rounded-full border border-white/10"
    />

    <div className="pointer-events-none absolute -bottom-24 left-1/3
      h-48 w-48 rounded-full bg-white/[0.04]"
    />


    {/* CTA CONTENT */}

    <div className="relative z-10 flex flex-col items-center
      justify-between gap-5 lg:flex-row lg:gap-6">


      {/* LEFT CONTENT */}

      <div className="flex flex-col items-center gap-4
        text-center sm:flex-row sm:text-left">


        {/* ICON */}

        <div className="flex h-12 w-12 shrink-0 items-center
          justify-center rounded-xl border border-white/15
          bg-white/10 text-[#86E3CD] backdrop-blur-sm
          transition-all duration-300 group-hover:bg-white/20
          md:h-14 md:w-14">

          <Briefcase className="h-6 w-6 md:h-7 md:w-7" />

        </div>


        {/* HEADING AND DESCRIPTION */}

        <div className="max-w-xl">

          <span className="text-[11px] font-semibold uppercase
            tracking-wider text-[#86E3CD]">

            Your Next Step

          </span>


          <h2 className="mt-1.5 text-xl font-bold leading-tight
            tracking-tight text-white md:text-2xl">

            Begin Your{" "}

            <span className="text-[#86E3CD]">
              EB-1 Visa Journey
            </span>

          </h2>


          <p className="mt-2 text-sm leading-6 text-white/80">

            Connect with Cybrix to discuss your achievements
            and explore personalized EB-1 visa consultancy support.

          </p>

        </div>

      </div>


      {/* RIGHT SIDE BUTTON */}

      <Link
        href="/contact-us"
        className="group/btn inline-flex shrink-0 items-center
        justify-center gap-2 rounded-lg bg-[#86E3CD]
        px-5 py-2.5 text-sm font-semibold text-[#10343A]
        transition-all duration-300 ease-in-out
        motion-safe:hover:-translate-y-1
        hover:bg-[#A7F3D0] hover:shadow-lg"
      >

        Schedule a Consultation

        <ArrowRight className="h-4 w-4 transition-transform
          duration-300 group-hover/btn:translate-x-1"
        />

      </Link>

    </div>

  </div>

</section>
    </div>

  );

}