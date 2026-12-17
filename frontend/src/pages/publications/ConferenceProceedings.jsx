import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

import { Link } from "react-router-dom";

import {
  ArrowRight,
  Database,
  FileCheck2,
  Globe,
  Link as LinkIcon,
  Unlock,
  Presentation,
} from "lucide-react";


// =========================================
// BENEFITS DATA
// =========================================

const benefits = [
  {
    icon: FileCheck2,
    title: "Peer review",
    description:
      "The conference editorial committee reviews submissions for relevance, scientific quality and clarity.",
  },
  {
    icon: Presentation,
    title: "Oral and poster presentations",
    description:
      "The committee considers accepted abstracts for talks or poster sessions where you can discuss your results with peers.",
  },
  {
    icon: Globe,
    title: "Global dissemination",
    description:
      "Published proceedings let researchers around the world read your findings, even if they missed the conference.",
  },
];


// =========================================
// PUBLICATION SERVICES DATA
// =========================================

const services = [
  {
    icon: Database,
    title: "Indexing & Archiving",
    description:
      "We help organisers archive proceedings and prepare them for indexing. Scopus and Web of Science make their own decisions about coverage.",
  },
  {
    icon: LinkIcon,
    title: "DOI Assignment",
    description:
      "Each paper published in our proceedings receives a digital object identifier (DOI) so readers can locate and cite it.",
  },
  {
    icon: Unlock,
    title: "Open Access Options",
    description:
      "Open access lets readers view your work without a subscription. Check the conference publication guidelines for available options.",
  },
];


// =========================================
// CONFERENCE PROCEEDINGS PAGE
// =========================================

export default function ConferenceProceedingsPage() {

  return (

    <div className="overflow-hidden bg-white">


      {/* =====================================
                    HERO SECTION
      ===================================== */}

      <section
        data-hero
        className="group/hero relative flex min-h-[340px]
        w-full items-center justify-center overflow-hidden
        bg-[#10343A] py-16 text-center text-white
        md:min-h-[420px] md:py-20"
      >

        {/* Background Image */}

        <div className="absolute inset-0 overflow-hidden">

          <img
            src="/conference-proceeding.png"
            alt=""
            fetchPriority="high"
            className="absolute inset-0 h-full w-full
            object-cover object-center transition-transform
            duration-700 ease-in-out
            motion-safe:group-hover/hero:scale-105"
          />

        </div>


        {/* Hero Overlay */}

        <div
          className="pointer-events-none absolute inset-0
          bg-gradient-to-r from-[#092F35]/80
          via-[#092F35]/65 to-[#092F35]/75"
        />


        {/* Hero Content */}

        <div className="container relative z-10 mx-auto px-5 md:px-6">

          <div className="proceedings-hero-content mx-auto max-w-5xl">


            {/* Small Heading */}

            <span className="inline-flex items-center gap-3
              text-xs font-semibold uppercase tracking-[0.2em]
              text-[#5EEAD4] md:text-sm">

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

              Review · Present · Publish

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

            </span>


            {/* Hero Heading */}

            <h1 className="mt-5 text-3xl font-bold leading-tight
              tracking-tight !text-white sm:text-4xl
              md:text-5xl lg:text-6xl">

              Conference{" "}

              <span className="text-[#86E3CD]">

                Proceedings

              </span>

            </h1>


            {/* Hero Description */}

            <p className="mx-auto mt-5 max-w-3xl
              text-base leading-relaxed text-white/90
              md:text-lg">

              Cybrix publishes accepted conference abstracts
              in the proceedings so your research reaches
              readers beyond the event.

            </p>


            {/* Hero Button */}

            <div className="mt-7 flex justify-center">

              <Link
                to="/conference/upcoming-conferences"
                className="group/btn inline-flex w-fit max-w-full
                items-center justify-center gap-2 rounded-lg
                bg-[#5EEAD4] px-5 py-3 text-sm font-semibold
                !text-[#10343A] transition-all duration-300
                motion-safe:hover:-translate-y-1
                hover:bg-[#99F6E4] hover:shadow-lg
                focus-visible:ring-2 focus-visible:ring-white
                focus-visible:ring-offset-2
                focus-visible:ring-offset-[#10343A]
                sm:px-6"
              >

                View Upcoming Conferences

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 transition-transform
                  duration-300
                  motion-safe:group-hover/btn:translate-x-1"
                />

              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
             REVIEW TO PUBLICATION PROCESS
      ===================================== */}

      <section className="relative w-full bg-white py-10 md:py-14">

        <div className="container mx-auto max-w-6xl px-5 md:px-6">


          {/* Section Heading */}

          <div className="mx-auto max-w-3xl text-center">

            <div className="flex items-center justify-center gap-3">

              <span className="h-px w-7 bg-[#0F766E]" />

              <span className="text-xs font-semibold uppercase
                tracking-[0.18em] text-[#0F766E]">

                Publication Journey

              </span>

              <span className="h-px w-7 bg-[#0F766E]" />

            </div>


            <h2 className="mt-3 text-2xl font-bold
              tracking-tight text-[#10343A]
              sm:text-3xl lg:text-4xl">

              From review to{" "}

              <span className="text-[#0F766E]">

                publication

              </span>

            </h2>


            <div className="mx-auto mt-4 h-[3px] w-12
              rounded-full bg-[#0F766E]"
            />

          </div>


          {/* PUBLICATION TIMELINE */}

          <div className="relative mt-9 md:mt-12">


            {/* Horizontal Desktop Connector */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute
              left-[16.6667%] right-[16.6667%]
              top-8 hidden border-t-2 border-dashed
              border-[#9BCBC1] md:block"
            />


            {/* Timeline Steps */}

            <ol className="relative grid grid-cols-1 gap-6
              md:grid-cols-3 md:gap-5">


              {benefits.map(
                ({ title, description, icon: Icon }, index) => (

                  <li
                    key={title}
                    className="group relative flex min-w-0
                    items-start gap-4 md:flex-col
                    md:items-center md:gap-0"
                  >


                    {/* Mobile Vertical Connector */}

                    {index < benefits.length - 1 && (

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute
                        -bottom-6 left-8 top-16 w-px
                        bg-[#B5D9D1] md:hidden"
                      />

                    )}


                    {/* TIMELINE ICON */}

                    <div className="relative z-10 flex h-16 w-16
                      shrink-0 items-center justify-center
                      rounded-full border-[5px] border-white
                      bg-[#0F766E] text-white shadow-md
                      transition-all duration-500
                      motion-safe:group-hover:scale-110
                      group-hover:bg-[#10343A]">

                      <Icon
                        size={25}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />

                    </div>


                    {/* STEP CONTENT */}

                    <div className="relative flex w-full min-w-0
                      flex-1 flex-col overflow-hidden
                      rounded-xl border border-[#D5E5E2]
                      bg-[#F8FBFA] p-4 shadow-sm
                      transition-all duration-500
                      ease-out group-hover:border-[#0F766E]/40
                      group-hover:bg-white group-hover:shadow-lg
                      md:mt-5 md:p-5 md:text-center">


                      {/* Step Number */}

                      <span className="text-xs font-semibold
                        uppercase tracking-[0.16em]
                        text-[#0F766E]">

                        Step {String(index + 1).padStart(2, "0")}

                      </span>


                      {/* Step Title */}

                      <h3 className="mt-2 text-base font-bold
                        leading-6 text-[#10343A]
                        transition-colors duration-300
                        group-hover:text-[#0F766E]
                        md:flex md:min-h-[48px]
                        md:items-center md:justify-center
                        lg:text-lg">

                        {title}

                      </h3>


                      {/* Divider */}

                      <div className="mt-3 h-[2px] w-8
                        rounded-full bg-[#0F766E]
                        transition-all duration-500
                        group-hover:w-14 md:mx-auto"
                      />


                      {/* Step Description */}

                      <p className="mt-3 flex-1 text-sm
                        leading-6 text-muted-foreground">

                        {description}

                      </p>


                      {/* Animated Bottom Border */}

                      <div className="pointer-events-none
                        absolute bottom-0 left-0 h-[3px]
                        w-0 bg-[#0F766E] transition-all
                        duration-500 group-hover:w-full"
                      />

                    </div>

                  </li>

                )
              )}

            </ol>

          </div>

        </div>

      </section>


      {/* =====================================
                PUBLICATION SERVICES
      ===================================== */}

      <section className="relative w-full overflow-hidden
        bg-[#F2F8F7] py-10 md:py-14">

        <div className="container mx-auto max-w-6xl px-5 md:px-6">


          {/* Section Heading */}

          <div className="mx-auto max-w-3xl text-center">

            <div className="flex items-center justify-center gap-3">

              <span className="h-px w-7 bg-[#0F766E]" />

              <span className="text-xs font-semibold uppercase
                tracking-[0.18em] text-[#0F766E]">

                Publishing Support

              </span>

              <span className="h-px w-7 bg-[#0F766E]" />

            </div>


            <h2 className="mt-3 text-2xl font-bold
              tracking-tight text-[#10343A]
              sm:text-3xl lg:text-4xl">

              Publication{" "}

              <span className="text-[#0F766E]">

                services

              </span>

            </h2>


            <p className="mx-auto mt-3 max-w-2xl
              text-sm leading-7 text-muted-foreground
              md:text-base">

              How can readers find, cite and access
              your conference paper?

            </p>


            <div className="mx-auto mt-4 h-[3px] w-12
              rounded-full bg-[#0F766E]"
            />

          </div>


          {/* SERVICES CONTENT */}

          <div className="mt-8 grid items-stretch gap-7
            lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">


            {/* LEFT SIDE IMAGE */}

            <div className="group relative min-h-[240px]
              w-full sm:min-h-[300px]">


              {/* Decorative Background */}

              <div
                aria-hidden="true"
                className="absolute -bottom-2 -left-2 hidden
                h-28 w-28 rounded-xl bg-[#D1F2E8] lg:block"
              />


              {/* Main Image */}

              <div className="absolute inset-0 overflow-hidden
                rounded-xl shadow-md">

                <img
                  src="/photo3.jpg"
                  alt="Researchers reading together in a library"
                  loading="lazy"
                  className="h-full w-full object-cover
                  object-center transition-transform
                  duration-700 ease-in-out
                  motion-safe:group-hover:scale-105"
                />

                <div className="pointer-events-none absolute
                  inset-0 bg-gradient-to-t
                  from-[#10343A]/10 to-transparent"
                />

              </div>

            </div>


            {/* RIGHT SIDE ACCORDION */}

            <div className="flex min-w-0 flex-col justify-center">

              <Accordion
                type="single"
                collapsible
               
                className="flex w-full min-w-0 flex-col gap-3"
              >


                {services.map(
                  ({ title, description, icon: Icon }) => (

                    <AccordionItem
                      key={title}
                      value={title}
                      className="group overflow-hidden rounded-xl
                      border border-[#D5E5E2] bg-white
                      shadow-sm transition-all duration-300
                      hover:border-[#0F766E]/40
                      hover:shadow-md
                      data-[state=open]:border-[#0F766E]/50"
                    >


                      {/* Accordion Header */}

                      <AccordionTrigger
                        className="min-w-0 gap-3 px-4 py-4
                        text-left text-base font-semibold
                        text-[#10343A] transition-colors
                        duration-300 hover:bg-[#F8FBFA]
                        hover:text-[#0F766E] hover:no-underline
                        focus-visible:outline focus-visible:outline-2
                        focus-visible:outline-offset-[-2px]
                        focus-visible:outline-[#0F766E]
                        data-[state=open]:bg-[#F8FBFA]
                        data-[state=open]:text-[#0F766E]
                        [&>svg]:shrink-0
                        [&>svg]:text-[#0F766E]
                        sm:px-5"
                      >


                        {/* Header Icon */}

                        <span className="flex h-11 w-11 shrink-0
                          items-center justify-center rounded-lg
                          bg-[#D1F2E8] text-[#0F766E]
                          transition-all duration-300
                          group-data-[state=open]:bg-[#0F766E]
                          group-data-[state=open]:text-white">

                          <Icon
                            size={22}
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />

                        </span>


                        {/* Service Title */}

                        <span className="min-w-0 flex-1
                          text-sm leading-6 sm:text-base">

                          {title}

                        </span>

                      </AccordionTrigger>


                      {/* Accordion Content */}

                      <AccordionContent className="p-0">

                        <div className="px-4 pb-5 sm:px-5">


                          {/* Content Divider */}

                          <div className="mb-4 h-px
                            w-full bg-[#E5EEEC]"
                          />


                          {/* Service Description */}

                          <p className="text-sm leading-7
                            text-muted-foreground
                            sm:pl-[56px]">

                            {description}

                          </p>

                        </div>

                      </AccordionContent>

                    </AccordionItem>

                  )
                )}

              </Accordion>

            </div>

          </div>

        </div>

      </section>

    </div>

  );

}