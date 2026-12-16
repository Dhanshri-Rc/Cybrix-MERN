import { useEffect, useRef } from "react";
import Link from "@/compat/link";

import {
  Search,
  Edit,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";


// TRADEMARK BENEFITS

const trademarkBenefits = [
  {
    title: "Nationwide Priority",
    description:
      "Establishes your rights to use the mark nationwide for your specific goods or services.",
  },
  {
    title: "Legal Presumption of Ownership",
    description:
      "A registered trademark serves as legal evidence of your ownership and exclusive rights.",
  },
  {
    title: "Deters Others",
    description:
      "Discourages others from using confusingly similar marks and makes it easier to stop them if they do.",
  },
];


// TRADEMARK SERVICES

const trademarkServices = [
  {
    icon: Search,
    title: "Clearance Search",
    description:
      "We conduct comprehensive searches to ensure your desired mark is available for use and registration.",
  },
  {
    icon: Edit,
    title: "Application Filing",
    description:
      "Our experts prepare and file your trademark application with the appropriate national office to maximize success.",
  },
  {
    icon: ShieldCheck,
    title: "Monitoring & Enforcement",
    description:
      "We offer services to monitor for infringing marks and can assist with enforcement actions to protect your brand.",
  },
];


export default function TrademarkPage() {

  const pageRef = useRef(null);


  // SCROLL REVEAL ANIMATION

  useEffect(() => {

    const page = pageRef.current;

    if (!page || !("IntersectionObserver" in window)) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const elements = page.querySelectorAll(
      "[data-trademark-reveal]"
    );

    const observer = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("trademark-visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.1,
      }
    );

    elements.forEach((element) => {

      element.classList.add("trademark-pending");

      observer.observe(element);

    });

    return () => {

      observer.disconnect();

      elements.forEach((element) => {

        element.classList.remove(
          "trademark-pending",
          "trademark-visible"
        );

      });

    };

  }, []);


  return (

    <div ref={pageRef} className="overflow-hidden bg-white">


      {/* ==================================
                  HERO SECTION
      ================================== */}

      <section
        data-hero
        className="group relative flex min-h-[340px] w-full items-center justify-center overflow-hidden bg-[#10343A] py-20 text-center text-white md:min-h-[420px] md:py-24"
      >

        {/* Background Image */}

        <div className="absolute inset-0 overflow-hidden">

          <img
            src="/trademark-hero.png"
            alt="Trademark registration and brand identity protection"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ease-out motion-safe:group-hover:scale-105"
          />

        </div>


        {/* Hero Overlay */}

        <div className="absolute inset-0 bg-[#092F35]/65" />


        {/* Hero Content */}

        <div className="container relative z-10 mx-auto px-5 md:px-6">

          <div className="trademark-hero-content mx-auto max-w-4xl">

            <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#5EEAD4] md:text-sm">

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

              Identity · Protection · Recognition

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

            </span>


            <h1 className="mt-5 text-3xl font-bold tracking-tight !text-white sm:text-4xl md:text-5xl lg:text-6xl">

              Trademark Registration

            </h1>


            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/90 md:text-lg">

              Secure your brand identity. A trademark protects
              your brand names, logos, and slogans, distinguishing
              your goods and services from the competition.

            </p>

          </div>

        </div>

      </section>


 {/* WHY REGISTER A TRADEMARK */}

<section className="w-full bg-white py-8 md:py-10">

  <div className="container mx-auto max-w-6xl px-5 md:px-6">

    <div className="grid items-stretch gap-6 md:grid-cols-2 lg:gap-10">

      {/* LEFT SIDE IMAGE */}

      <div
        data-trademark-reveal
        className="group relative min-h-[240px] w-full sm:min-h-[280px]"
      >

        {/* Background Decoration */}

        <div className="absolute -bottom-2 -left-2 hidden h-24 w-24 rounded-xl bg-[#D1F2E8] md:block" />

        {/* Main Image */}

        <div className="absolute inset-0 overflow-hidden rounded-xl bg-[#F2F8F7] shadow-md">

          <img
            src="/trademark-registration.png"
            alt="Trademark consultation and brand registration"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-in-out motion-safe:group-hover:scale-105"
          />

        </div>

      </div>


      {/* RIGHT SIDE CONTENT */}

      <div
        data-trademark-reveal
        className="flex h-full min-w-0 flex-col justify-center"
      >

        {/* Small Heading */}

        <div className="flex items-center justify-center gap-2 md:justify-start">

          <span className="h-[2px] w-6 shrink-0 bg-[#0F766E]" />

          <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">

            Protect Your Brand Identity

          </span>

        </div>


        {/* Main Heading */}

        <h2 className="mt-2 text-center text-2xl font-bold leading-tight tracking-tight text-[#10343A] md:text-left lg:text-3xl">

          Why Register a{" "}

          <span className="text-[#0F766E]">
            Trademark?
          </span>

        </h2>


        {/* Divider */}

        <div className="mx-auto mt-3 h-[3px] w-10 rounded-full bg-[#0F766E] md:mx-0" />


        {/* TRADEMARK BENEFITS */}

        <div className="mt-4 space-y-3">

          {trademarkBenefits.map((benefit) => (

            <div
              key={benefit.title}
              className="group/benefit flex items-start gap-3"
            >

              {/* Benefit Icon */}

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D1F2E8] text-[#0F766E] transition-colors duration-300 group-hover/benefit:bg-[#0F766E] group-hover/benefit:text-white">

                <ShieldCheck className="h-5 w-5" />

              </div>


              {/* Benefit Text */}

              <div className="min-w-0 flex-1">

                <h3 className="text-sm font-bold leading-5 text-[#10343A] lg:text-base">

                  {benefit.title}

                </h3>

                <p className="mt-1 text-sm leading-6 text-muted-foreground">

                  {benefit.description}

                </p>

              </div>

            </div>

          ))}

        </div>


        {/* Application Button */}

        <div className="mt-4 flex justify-center md:justify-start">

          <Link
            href="/contact-us"
            className="group/btn inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 motion-safe:hover:-translate-y-1 hover:bg-[#115E59] hover:shadow-md"
          >

            Start Your Application

            <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 motion-safe:group-hover/btn:translate-x-1" />

          </Link>

        </div>

      </div>

    </div>

  </div>

</section>


      {/* ==================================
             OUR TRADEMARK SERVICES
      ================================== */}

      <section className="w-full bg-[#F2F8F7] py-8 md:py-10">

        <div className="container mx-auto max-w-6xl px-5 md:px-6">


          {/* SECTION HEADING */}

          <div
            data-trademark-reveal
            className="mx-auto max-w-2xl text-center"
          >

            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">

              Comprehensive Brand Protection

            </span>


            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#10343A] md:text-3xl">

              Our Trademark Services

            </h2>


            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted-foreground">

              We provide a full suite of services to protect
              and enforce your brand.

            </p>


            <div className="mx-auto mt-3 h-[3px] w-10 rounded-full bg-[#0F766E]" />

          </div>


          {/* TRADEMARK SERVICE CARDS */}

          <div className="mt-6 grid auto-rows-fr grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">

            {trademarkServices.map((service) => (

              <div
                key={service.title}
                data-trademark-reveal
                className="trademark-service-card h-full min-w-0"
              >

                <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#D5E5E2] bg-white p-4 shadow-sm transition-all duration-300 ease-out motion-safe:hover:-translate-y-1.5 hover:border-[#0F766E]/40 hover:shadow-lg md:p-5">


                  {/* Decorative Circle */}

                  <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-[#0F766E]/5 transition-transform duration-500 motion-safe:group-hover:scale-150" />


                  {/* CARD ICON */}

                  <div className="relative mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-[#D1F2E8] text-[#0F766E] transition-all duration-300 motion-safe:group-hover:scale-105 group-hover:bg-[#0F766E] group-hover:text-white">

                    <service.icon className="h-5 w-5" />

                  </div>


                  {/* CARD TITLE */}

                  <h3 className="text-base font-bold leading-6 text-[#10343A] transition-colors duration-300 group-hover:text-[#0F766E]">

                    {service.title}

                  </h3>


                  {/* CARD DESCRIPTION */}

                  <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">

                    {service.description}

                  </p>


                  {/* ANIMATED BOTTOM BORDER */}

                  <div className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-[#0D9488] transition-all duration-500 group-hover:w-full" />

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

    </div>

  );

}