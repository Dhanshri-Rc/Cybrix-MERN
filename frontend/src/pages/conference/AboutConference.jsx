import { useEffect, useRef } from "react";
import {
  CheckCircle,
  Presentation,
  BookOpen,
  Users,
  Award,
  Globe,
  ArrowRight,
  CalendarCheck,
  CheckCircle2 ,
} from "lucide-react";

import Link from "@/compat/link";
import Image from "@/compat/image";

const corePrinciples = [
  {
    icon: Users,
    title: "Fostering Collaboration",
    description:
      "We create environments that encourage networking and interdisciplinary collaboration among academics, researchers, and industry professionals.",
  },
  {
    icon: Presentation,
    title: "Promoting Innovation",
    description:
      "Our conferences are platforms for showcasing cutting-edge research and innovative ideas that have the potential to shape the future.",
  },
  {
    icon: CheckCircle,
    title: "Ensuring Quality",
    description:
      "Through a rigorous peer-review process, we maintain the highest standards of academic integrity and quality for all presented work.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description:
      "We aim to bring together diverse perspectives from around the world to enrich discussions and broaden the impact of research.",
  },
];

const conferenceServices = [
  {
    icon: Presentation,
    title: "Event Management",
    description:
      "Comprehensive planning and execution for conferences of all sizes.",
  },
  {
    icon: BookOpen,
    title: "Proceedings Publication",
    description:
      "Ensuring your research reaches a global audience through indexed publications.",
  },
  {
    icon: Users,
    title: "Speaker & Sponsor Coordination",
    description:
      "Connecting your event with leading voices and industry partners.",
  },
  {
    icon: Award,
    title: "Awards & Recognition",
    description:
      "Celebrating academic excellence and outstanding contributions.",
  },
];

export default function AboutConferencePage() {

  const pageRef = useRef(null);

  // Scroll animation without Framer Motion

  useEffect(() => {

    const page = pageRef.current;

    if (!page || !("IntersectionObserver" in window)) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const elements = page.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
      }
    );

    elements.forEach((element) => {
      element.classList.add("reveal-pending");
      observer.observe(element);
    });

    return () => observer.disconnect();

  }, []);

  return (

    <div ref={pageRef} className="overflow-hidden bg-background">

      {/* HERO SECTION */}

   <section
  data-hero
  className="group relative flex min-h-[340px] w-full items-center justify-center overflow-hidden  py-20 text-center text-white md:min-h-[420px] md:py-24"
>

  {/* Background Image with Smooth Hover Effect */}

  <div className="absolute inset-0 overflow-hidden">

    <Image
      src="/conference-hero.jpg"
      alt="Conference audience"
      fill
      className="conference-hero-image object-cover object-center transition-transform duration-1000 ease-in-out motion-safe:group-hover:scale-105"
    />

  </div>


  {/* Hero Overlay */}

  <div className="pointer-events-none absolute inset-0 bg-[#092F35]/60" />


  {/* Hero Content */}

  <div className="container relative z-10 mx-auto px-5 md:px-6">

    <div className="conference-hero-content mx-auto max-w-4xl">

      <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#5EEAD4] md:text-sm">

        <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

        Connect · Collaborate · Innovate

        <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

      </span>


      <h1 className="mt-5 text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">

        About Cybrix Conferences

      </h1>


      <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/90 md:text-lg">

        Advancing knowledge and fostering innovation by
        connecting the brightest minds from around the globe.

      </p>

    </div>

  </div>

</section>


     {/* OUR MISSION SECTION */}

<section className="w-full bg-background py-8 md:py-10">

  <div className="container mx-auto max-w-6xl px-5 md:px-6">

    <div className="grid items-stretch gap-7 md:grid-cols-2 lg:gap-10">

      {/* LEFT SIDE MISSION IMAGE */}

      <div
        data-reveal
        className="group relative min-h-[260px] w-full sm:min-h-[300px]"
      >

        {/* Background Decoration */}

        <div className="absolute -bottom-2 -left-2 hidden h-28 w-28 rounded-xl bg-[#D1F2E8] md:block" />


        {/* Main Image */}

        <div className="absolute inset-0 overflow-hidden rounded-xl shadow-md">

          <Image
            src="/conference-image.jpg"
            alt="Academic conference and research collaboration"
            fill
            className="object-cover object-center transition-transform duration-700 ease-in-out motion-safe:group-hover:scale-105"
          />

          {/* Image Overlay */}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10343A]/20 to-transparent" />

        </div>

      </div>


      {/* RIGHT SIDE MISSION CONTENT */}

      <div
        data-reveal
        className="flex min-w-0 flex-col justify-center text-center md:text-left"
      >

        {/* Small Heading */}

        <div className="flex items-center justify-center gap-2 md:justify-start">

          <span className="h-[2px] w-6 shrink-0 bg-[#0F766E]" />

          <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">

            Our Mission

          </span>

        </div>


        {/* Main Heading */}

        <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-[#10343A] lg:text-3xl">

          Our Mission in{" "}

          <span className="text-[#0F766E]">

            Conferencing

          </span>

        </h2>


        {/* Divider */}

        <div className="mx-auto mt-3 h-[3px] w-10 rounded-full bg-[#0F766E] md:mx-0" />


        {/* Description */}

        <p className="mt-4 text-sm leading-7 text-muted-foreground">

          At Cybrix, our mission is to provide a premier
          platform for researchers, academics, and industry
          professionals to present and discuss the most
          recent innovations, trends, and concerns in
          various fields of engineering and technology.

        </p>


        {/* Additional Description */}

        <p className="mt-2 text-sm leading-7 text-muted-foreground">

          We aim to create meaningful opportunities for knowledge
          exchange, interdisciplinary collaboration, and professional
          networking, connecting innovative minds to shape the
          future of research and technology.

        </p>


        {/* CONFERENCE HIGHLIGHTS */}

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">

          {[
            "Global Research Networking",
            "Knowledge Exchange",
            "Academic Collaboration",
            "Innovation & Technology",
          ].map((item) => (

            <div
              key={item}
              className="group/item flex items-center gap-2.5 rounded-lg border border-[#DCEAE7] bg-[#F2F8F7] px-3 py-2.5 text-left transition-all duration-300 hover:border-[#0F766E]/40 hover:bg-[#E5F4F1]"
            >

              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#D1F2E8] text-[#0F766E] transition-colors duration-300 group-hover/item:bg-[#0F766E] group-hover/item:text-white">

                <CheckCircle2 className="h-4 w-4" />

              </div>

              <span className="text-xs font-semibold leading-5 text-[#10343A]">

                {item}

              </span>

            </div>

          ))}

        </div>


        {/* Plan a Conference Button */}

        <div className="mt-5 flex justify-center md:justify-start">

          <Link
            href="/conference/plan-conference"
            className="group/btn inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 ease-in-out motion-safe:hover:-translate-y-1 hover:bg-[#115E59] hover:shadow-md"
          >

            Plan a Conference

            <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 motion-safe:group-hover/btn:translate-x-1" />

          </Link>

        </div>

      </div>

    </div>

  </div>

</section>

      {/* CORE PRINCIPLES SECTION */}

      <section className="w-full bg-[#F0F8F6] py-14 md:py-20">

        <div className="container mx-auto px-5 md:px-6">

          {/* Section Heading */}

          <div data-reveal className="mx-auto max-w-3xl text-center">

            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">

              What Drives Us

            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">

              Our Core Principles

            </h2>

            <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-[#0F766E]" />

          </div>


          {/* Principle Cards */}

          <div className="mt-10 grid auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {corePrinciples.map((principle, index) => (

              <div
                key={principle.title}
                data-reveal
                className="h-full"
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
              >

                <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#DCEAE7] bg-white p-6 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-2 hover:border-[#0F766E]/40 hover:shadow-xl">

                  {/* Animated Top Border */}

                  <div className="absolute left-0 top-0 h-1 w-0 bg-[#0F766E] transition-all duration-500 group-hover:w-full" />

                  {/* Icon */}

                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#E5F4F1] text-[#0F766E] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0F766E] group-hover:text-white">

                    <principle.icon className="h-7 w-7" />

                  </div>

                  <h3 className="text-lg font-bold leading-7 text-foreground">

                    {principle.title}

                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">

                    {principle.description}

                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* CONFERENCE SERVICES SECTION */}

      <section className="w-full bg-background py-14 md:py-20">

        <div className="container mx-auto px-5 md:px-6">

          <div data-reveal className="mx-auto max-w-3xl text-center">

            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">

              What We Offer

            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">

              Conference Services

            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">

              We offer a comprehensive range of services to
              make your conference a success.

            </p>

            <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-[#0F766E]" />

          </div>


          {/* Service Cards */}

          <div className="mt-12 grid auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {conferenceServices.map((service, index) => (

              <div
                key={service.title}
                data-reveal
                className="h-full"
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
              >

                <div className="group relative flex h-full flex-col items-center overflow-hidden rounded-xl border border-border bg-background p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#0F766E]/40 hover:shadow-xl">

                  {/* Background Decoration */}

                  <div className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150" />

                  {/* Service Icon */}

                  <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0F766E] group-hover:text-white">

                    <service.icon className="h-8 w-8" />

                  </div>

                  <h3 className="min-h-[56px] text-lg font-bold leading-7 text-foreground">

                    {service.title}

                  </h3>

                  <p className="mt-2 text-sm leading-7 text-muted-foreground">

                    {service.description}

                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* CTA SECTION */}

    {/* CTA SECTION */}

<section className="bg-[#EDF8F5] px-4 py-6 md:px-8 md:py-8 mb-8">

  <div
    data-reveal
    className="group relative mx-auto overflow-hidden rounded-2xl
    bg-gradient-to-r from-[#10343A] via-[#105653] to-[#08766B]
    px-6 py-8 text-white md:px-10 md:py-10 lg:px-12"
  >

    {/* Decorative Background Circles */}

    <div className="pointer-events-none absolute -right-24 -top-32
      h-[350px] w-[350px] rounded-full border border-white/10
      transition-transform duration-1000 group-hover:scale-110"
    />

    <div className="pointer-events-none absolute -right-16 -top-24
      h-[280px] w-[280px] rounded-full border border-white/10"
    />

    <div className="pointer-events-none absolute -bottom-32 left-1/3
      h-64 w-64 rounded-full bg-white/[0.04]"
    />


    {/* CTA MAIN CONTENT */}

    <div className="relative z-10 flex flex-col items-center
      justify-between gap-7 lg:flex-row lg:gap-10">

      {/* LEFT SIDE CONTENT */}

      <div className="flex flex-col items-center gap-5
        text-center sm:flex-row sm:text-left">

        {/* Calendar Icon */}

        <div className="flex h-16 w-16 shrink-0 items-center
          justify-center rounded-2xl border border-white/15
          bg-white/10 text-[#86E3CD] backdrop-blur-sm
          transition-all duration-300
          group-hover:bg-white/20 md:h-20 md:w-20">

          <CalendarCheck className="h-8 w-8 md:h-9 md:w-9" />

        </div>


        {/* HEADING AND DESCRIPTION */}

        <div className="max-w-2xl">

          <h2 className="text-2xl font-bold leading-tight
            tracking-tight text-white md:text-3xl">

            Plan Your Next{" "}

            <span className="text-[#86E3CD]">
              Conference
            </span>

          </h2>

          <p className="mt-3 text-sm leading-7
            text-white/80 md:text-base">

            Connect with Cybrix to organize your next academic
            event and bring researchers together.

          </p>

        </div>

      </div>


      {/* RIGHT SIDE BUTTONS */}

      <div className="flex shrink-0 flex-wrap items-center
        justify-center gap-3 lg:justify-end">

        {/* PLAN A CONFERENCE BUTTON */}

        <Link
          href="/conference/plan-conference"
          className="group/btn inline-flex items-center justify-center
          gap-3 rounded-xl bg-[#86E3CD] px-6 py-3
          text-sm font-semibold text-[#10343A]
          transition-all duration-300 ease-in-out
          hover:-translate-y-1 hover:bg-[#A7F3D0]
          hover:shadow-lg"
        >

          Plan a Conference

          <ArrowRight className="h-4 w-4 transition-transform
            duration-300 group-hover/btn:translate-x-1"
          />

        </Link>


        {/* CONTACT US BUTTON */}

        <Link
          href="/contact-us"
          className="inline-flex items-center justify-center
          rounded-xl border border-white/50 bg-white/5
          px-6 py-3 text-sm font-semibold text-white
          transition-all duration-300 ease-in-out
          hover:-translate-y-1 hover:bg-white
          hover:text-[#10343A] hover:shadow-lg"
        >

          Contact Us

        </Link>

      </div>

    </div>

  </div>

</section>

    </div>

  );
}