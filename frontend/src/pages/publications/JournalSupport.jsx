import { Link } from "react-router-dom";

import {
  ArrowRight,
  BookUp,
  FileText,
  Sparkles,
  Users,
} from "lucide-react";


// ========================================
// JOURNAL SUPPORT DATA
// ========================================

const supportInfo = [
  {
    icon: Sparkles,
    title: "Check the event theme",
    description:
      "Each conference, meeting and workshop has its own scope. Read the call for abstracts to see which engineering and technology topics are eligible.",
  },
  {
    icon: FileText,
    title: "Prepare your abstract",
    description:
      "State your research question, explain your approach and summarise your main findings. Include the observations or primary data that support your conclusion.",
  },
  {
    icon: Users,
    title: "Peer review",
    description:
      "The conference editorial committee reviews abstracts and considers them for oral or poster presentation.",
  },
  {
    icon: BookUp,
    title: "Publication of abstracts",
    description:
      "Cybrix publishes accepted abstracts in the conference proceedings as an online supplement to its journals.",
  },
];


// ========================================
// JOURNAL SUPPORT PAGE
// ========================================

export default function JournalSupportPage() {

  return (

    <div className="overflow-hidden bg-white">


      {/* =====================================
                    HERO SECTION
      ===================================== */}

      <section
        data-hero
        className="group/hero relative flex min-h-[340px] w-full
        items-center justify-center overflow-hidden bg-[#10343A]
        py-16 text-center text-white md:min-h-[420px] md:py-20"
      >

        {/* Background Image */}

        <div className="absolute inset-0 overflow-hidden">

          <img
            src="/journal-support.png"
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

          <div className="journal-support-hero-content mx-auto max-w-5xl">


            {/* Small Heading */}

            <span className="inline-flex items-center gap-3
              text-xs font-semibold uppercase tracking-[0.2em]
              text-[#5EEAD4] md:text-sm">

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

              Research · Submit · Publish

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

            </span>


            {/* Main Heading */}

            <h1 className="mt-5 text-3xl font-bold leading-tight
              tracking-tight !text-white sm:text-4xl
              md:text-5xl lg:text-6xl">

              Journal Publication{" "}

              <span className="text-[#86E3CD]">

                Support

              </span>

            </h1>


            {/* Description */}

            <p className="mx-auto mt-5 max-w-3xl text-base
              leading-relaxed text-white/90 md:text-lg">

              Find a journal for your manuscript or prepare an
              abstract for a Cybrix conference.

            </p>


            {/* Hero Buttons */}

            <div className="mt-7 flex flex-col items-center
              justify-center gap-3 sm:flex-row sm:gap-4">


              <Link
                to="/submit-journal"
                className="group/btn inline-flex w-fit max-w-full
                items-center justify-center gap-2 rounded-lg
                bg-[#5EEAD4] px-6 py-3 text-sm font-semibold
                !text-[#10343A] transition-all duration-300
                motion-safe:hover:-translate-y-1
                hover:bg-[#99F6E4] hover:shadow-lg
                focus-visible:ring-2 focus-visible:ring-white
                focus-visible:ring-offset-2
                focus-visible:ring-offset-[#10343A]"
              >

                Submit a manuscript

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 transition-transform
                  duration-300
                  motion-safe:group-hover/btn:translate-x-1"
                />

              </Link>


              <Link
                to="/publications"
                className="inline-flex w-fit max-w-full
                items-center justify-center rounded-lg
                border border-white/70 bg-white/10
                px-6 py-3 text-sm font-semibold !text-white
                backdrop-blur-sm transition-all duration-300
                motion-safe:hover:-translate-y-1
                hover:bg-white hover:!text-[#10343A]
                focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
              >

                Browse journals

              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
           ABSTRACT SUBMISSION GUIDELINES
      ===================================== */}

      <section className="w-full bg-white py-8 md:py-12">

        <div className="container mx-auto max-w-6xl px-5 md:px-6">

          <div className="grid items-stretch gap-7
            md:grid-cols-2 lg:gap-12">


            {/* LEFT SIDE IMAGE */}

            <div className="group relative min-h-[250px]
              w-full sm:min-h-[290px]">


              {/* Decorative Background */}

              <div
                aria-hidden="true"
                className="absolute -bottom-2 -left-2 hidden
                h-28 w-28 rounded-xl bg-[#D1F2E8] md:block"
              />


              {/* Main Image */}

              <div className="absolute inset-0 overflow-hidden
                rounded-xl shadow-md">

                <img
                  src="/photo-1543269865-cbf427effbad.jpg"
                  alt="Researchers discussing their work at a table"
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


            {/* RIGHT SIDE CONTENT */}

            <div className="flex flex-col justify-center
              text-center md:text-left">


              {/* Small Heading */}

              <div className="flex items-center justify-center
                gap-2 md:justify-start">

                <span className="h-[2px] w-6 bg-[#0F766E]" />

                <span className="text-xs font-semibold uppercase
                  tracking-wider text-[#0F766E]">

                  Guidance for authors

                </span>

              </div>


              {/* Main Heading */}

              <h2 className="mt-3 text-2xl font-bold leading-tight
                tracking-tight text-[#10343A]
                sm:text-3xl lg:text-[34px]">

                Abstract Submission{" "}

                <span className="text-[#0F766E]">

                  Guidelines

                </span>

              </h2>


              {/* Heading Divider */}

              <div className="mx-auto mt-3 h-[3px] w-10
                rounded-full bg-[#0F766E] md:mx-0"
              />


              {/* Description */}

              <p className="mt-4 text-sm leading-7
                text-muted-foreground">

                Cybrix conferences, meetings, summits and workshops
                give researchers a chance to present their findings
                and discuss them with peers.

              </p>


              <p className="mt-3 text-sm leading-7
                text-muted-foreground">

                Choose an event that fits your research. Check its
                submission deadline, word limit and required format
                before preparing your abstract.

              </p>


              {/* Conference Button */}

              <div className="mt-5 flex justify-center md:justify-start">

                <Link
                  to="/conference/upcoming-conferences"
                  className="group/btn inline-flex w-fit max-w-full
                  items-center justify-center gap-2 rounded-lg
                  bg-[#0F766E] px-5 py-2.5 text-sm font-semibold
                  !text-white transition-all duration-300
                  motion-safe:hover:-translate-y-1
                  hover:bg-[#115E59] hover:shadow-md
                  focus-visible:ring-2 focus-visible:ring-[#0F766E]
                  focus-visible:ring-offset-2"
                >

                  View upcoming conferences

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

        </div>

      </section>


      {/* =====================================
            ABSTRACT TO PUBLICATION PROCESS
      ===================================== */}

      <section className="relative w-full overflow-hidden
        bg-[#F2F8F7] py-10 md:py-14">

        <div className="container relative mx-auto
          max-w-6xl px-5 md:px-6">


          {/* SECTION HEADING */}

          <div className="mx-auto max-w-3xl text-center">

            <div className="flex items-center justify-center gap-3">

              <span className="h-px w-7 bg-[#0F766E]" />

              <span className="text-xs font-semibold uppercase
                tracking-[0.18em] text-[#0F766E]">

                Publication Process

              </span>

              <span className="h-px w-7 bg-[#0F766E]" />

            </div>


            <h2 className="mt-3 text-2xl font-bold tracking-tight
              text-[#10343A] sm:text-3xl lg:text-4xl">

              From Abstract to{" "}

              <span className="text-[#0F766E]">

                Publication

              </span>

            </h2>


            <div className="mx-auto mt-4 h-[3px] w-12
              rounded-full bg-[#0F766E]"
            />

          </div>


          {/* PROCESS STEPS */}

          <div className="relative mt-10 md:mt-12">


            {/* Desktop Connecting Line */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute
              left-[12.5%] right-[12.5%] top-8 hidden
              border-t-2 border-dashed border-[#9BCBC1]
              lg:block"
            />


            {/* Process Grid */}

            <ol className="relative grid auto-rows-fr
              grid-cols-1 gap-x-5 gap-y-8
              sm:grid-cols-2 lg:grid-cols-4">


              {supportInfo.map(
                ({ icon: Icon, title, description }, index) => (

                  <li
                    key={title}
                    className="group relative flex h-full
                    min-w-0 flex-col items-center"
                  >


                    {/* PROCESS ICON */}

                    <div className="relative z-10 flex h-16 w-16
                      shrink-0 items-center justify-center
                      rounded-full border-[5px] border-[#F2F8F7]
                      bg-[#0F766E] text-white shadow-md
                      transition-all duration-500
                      motion-safe:group-hover:scale-110
                      group-hover:bg-[#10343A]">

                      <Icon
                        size={26}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />

                    </div>


                    {/* CONTENT PANEL */}

                    <div className="relative mt-5 flex w-full
                      flex-1 flex-col overflow-hidden
                      rounded-xl border border-[#D5E5E2]
                      bg-white px-5 pb-5 pt-4 text-center
                      shadow-sm transition-all duration-500
                      ease-out motion-safe:group-hover:-translate-y-1
                      group-hover:border-[#0F766E]/40
                      group-hover:shadow-lg">


                      {/* Step Number */}

                      <span className="text-xs font-semibold
                        uppercase tracking-[0.15em]
                        text-[#0F766E]">

                        Step {String(index + 1).padStart(2, "0")}

                      </span>


                      {/* Step Title */}

                      <h3 className="mt-3 text-base font-bold
                        leading-6 text-[#10343A]
                        transition-colors duration-300
                        group-hover:text-[#0F766E]
                        lg:min-h-[48px]">

                        {title}

                      </h3>


                      {/* Divider */}

                      <div className="mx-auto mt-3 h-[2px] w-7
                        rounded-full bg-[#0F766E]
                        transition-all duration-500
                        group-hover:w-14"
                      />


                      {/* Description */}

                      <p className="mt-3 flex-1 text-sm
                        leading-6 text-muted-foreground">

                        {description}

                      </p>


                      {/* Animated Bottom Border */}

                      <div className="pointer-events-none absolute
                        bottom-0 left-1/2 h-[3px] w-0
                        -translate-x-1/2 bg-[#0F766E]
                        transition-all duration-500
                        group-hover:w-full"
                      />

                    </div>

                  </li>

                )
              )}

            </ol>

          </div>


          {/* =====================================
                   CONTACT SUPPORT
          ===================================== */}

          <div className="relative mt-8 overflow-hidden
            rounded-xl bg-gradient-to-r from-[#10343A]
            via-[#105653] to-[#08766B]
            px-5 py-5 md:px-7 md:py-6">


            {/* Decorative Background */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute
              -right-12 -top-16 h-44 w-44
              rounded-full border border-white/10"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute
              -right-6 -top-10 h-32 w-32
              rounded-full border border-white/10"
            />


            {/* Contact Content */}

            <div className="relative flex flex-col items-center
              justify-between gap-4 text-center
              sm:flex-row sm:text-left">


              <div className="flex flex-col items-center
                gap-3 sm:flex-row">

                <div className="flex h-11 w-11 shrink-0
                  items-center justify-center rounded-lg
                  border border-white/20 bg-white/10
                  text-[#86E3CD]">

                  <FileText size={22} aria-hidden="true" />

                </div>


                <p className="text-base font-semibold
                  leading-6 !text-white md:text-lg">

                  Unsure where to submit your research?

                </p>

              </div>


              {/* Contact Button */}

              <Link
                to="/contact-us"
                className="group/btn inline-flex w-fit
                shrink-0 items-center justify-center gap-2
                rounded-lg bg-[#86E3CD] px-5 py-2.5
                text-sm font-semibold !text-[#10343A]
                transition-all duration-300
                motion-safe:hover:-translate-y-1
                hover:bg-white hover:shadow-lg
                focus-visible:ring-2 focus-visible:ring-white"
              >

                Contact our team

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300
                  motion-safe:group-hover/btn:translate-x-1"
                />

              </Link>

            </div>

          </div>

        </div>

      </section>

    </div>

  );

}