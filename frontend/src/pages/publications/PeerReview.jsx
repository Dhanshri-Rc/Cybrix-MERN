import React from "react";

import {
  FileUp,
  Search,
  UserCheck,
  MessageSquare,
  CheckCircle,
} from "lucide-react";


// ==========================================
// PEER REVIEW DATA
// ==========================================

const reviewSteps = [
  {
    icon: FileUp,
    title: "Manuscript Submission",
    description:
      "Authors submit their complete research manuscript through our online portal for initial consideration.",
  },
  {
    icon: Search,
    title: "Initial Editorial Screening",
    description:
      "Our in-house editors conduct a thorough check for scope, originality, plagiarism, and formatting compliance.",
  },
  {
    icon: UserCheck,
    title: "Peer Reviewer Assignment",
    description:
      "The manuscript is assigned to qualified, independent experts in the relevant field for a detailed evaluation.",
  },
  {
    icon: MessageSquare,
    title: "Constructive Feedback & Revisions",
    description:
      "Authors receive anonymized, constructive feedback from reviewers and are invited to make necessary revisions.",
  },
  {
    icon: CheckCircle,
    title: "Final Decision & Publication",
    description:
      "The revised manuscript is reassessed, and upon final approval, it proceeds to the publication stage.",
  },
];


// ==========================================
// PEER REVIEW PAGE
// ==========================================

export default function PeerReviewPage() {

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
            src="/peer-review.png"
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
          aria-hidden="true"
          className="pointer-events-none absolute inset-0
          bg-gradient-to-r from-[#092F35]/80
          via-[#092F35]/65 to-[#092F35]/75"
        />


        {/* Hero Content */}

        <div className="container relative z-10 mx-auto px-5 md:px-6">

          <div className="peer-review-hero-content mx-auto max-w-5xl">


            {/* Small Heading */}

            <span className="inline-flex items-center gap-3
              text-xs font-semibold uppercase tracking-[0.2em]
              text-[#5EEAD4] md:text-sm">

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

              Evaluate · Refine · Publish

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

            </span>


            {/* Hero Heading */}

            <h1 className="mt-5 text-3xl font-bold leading-tight
              tracking-tight !text-white sm:text-4xl
              md:text-5xl lg:text-6xl">

              Upholding{" "}

              <span className="text-[#86E3CD]">

                Academic Integrity

              </span>

            </h1>


            {/* Hero Description */}

            <p className="mx-auto mt-5 max-w-3xl
              text-base leading-relaxed text-white/90
              md:text-lg">

              Follow your manuscript through editorial screening,
              independent review and revisions to the final
              publication decision.

            </p>

          </div>

        </div>

      </section>


    

      
{/* OUR PHILOSOPHY SECTION */}

<section
  aria-labelledby="philosophy"
  className="w-full bg-white py-8 md:py-12"
>

  <div className="container mx-auto max-w-6xl px-5 md:px-6">

    <div className="grid items-stretch gap-6
      md:grid-cols-2 lg:gap-10">


      {/* LEFT SIDE IMAGE */}

      <div className="group relative min-h-[240px]
        w-full sm:min-h-[280px] md:min-h-0">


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
            src="/Peer Review Process Workspace.png"
            alt="Academic researchers reviewing and evaluating manuscripts"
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

      <div className="flex min-w-0 flex-col justify-center
        text-center md:text-left">


        {/* Small Heading */}

        <div className="flex items-center justify-center
          gap-2 md:justify-start">

          <span className="h-[2px] w-6 bg-[#0F766E]" />

          <span className="text-xs font-semibold uppercase
            tracking-wider text-[#0F766E]">

            Our Philosophy

          </span>

        </div>


        {/* Main Heading */}

        <h2
          id="philosophy"
          className="mt-3 text-2xl font-bold leading-tight
          tracking-tight text-[#10343A]
          sm:text-3xl lg:text-[34px]"
        >

          A Foundation of{" "}

          <span className="text-[#0F766E]">

            Trust &amp; Quality

          </span>

        </h2>


        {/* Heading Divider */}

        <div className="mx-auto mt-3 h-[3px] w-10
          rounded-full bg-[#0F766E] md:mx-0"
        />


        {/* Original Description */}

        <p className="mt-4 text-sm leading-7
          text-muted-foreground">

          At Cybrix, independent experts assess the
          originality, scientific merit and significance
          of each manuscript sent for review.

        </p>


        <p className="mt-3 text-sm leading-7
          text-muted-foreground">

          Their feedback helps authors clarify their
          methods, address gaps in the evidence and
          explain why their findings matter.

        </p>


        {/* Additional Content */}

        <p className="mt-3 text-sm leading-7
          text-muted-foreground">

          A rigorous peer review process promotes academic
          integrity, encourages constructive scholarly
          dialogue and contributes to the reliability and
          quality of published research.

        </p>

      </div>

    </div>

  </div>

</section>


      {/* =====================================
                  PEER REVIEW PROCESS
      ===================================== */}

      <section
        aria-labelledby="review-process"
        className="relative w-full overflow-hidden
        bg-[#F2F8F7] py-10 md:py-14"
      >

        <div className="container relative mx-auto
          max-w-7xl px-5 md:px-6">


          {/* SECTION HEADING */}

          <div className="mx-auto max-w-3xl text-center">

            <div className="flex items-center justify-center gap-3">

              <span className="h-px w-7 bg-[#0F766E]" />

              <span className="text-xs font-semibold uppercase
                tracking-[0.18em] text-[#0F766E]">

                Editorial Workflow

              </span>

              <span className="h-px w-7 bg-[#0F766E]" />

            </div>


            <h2
              id="review-process"
              className="mt-3 text-2xl font-bold tracking-tight
              text-[#10343A] sm:text-3xl lg:text-4xl"
            >

              Our{" "}

              <span className="text-[#0F766E]">

                Peer Review

              </span>{" "}

              Process

            </h2>


            <div className="mx-auto mt-4 h-[3px] w-12
              rounded-full bg-[#0F766E]"
            />

          </div>


          {/* =====================================
                    REVIEW TIMELINE
          ===================================== */}

          <div className="relative mt-9 lg:mt-12">


            {/* Desktop Connecting Line */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute
              left-[10%] right-[10%] top-8 hidden
              border-t-2 border-dashed border-[#9BCBC1]
              lg:block"
            />


            {/* Review Steps */}

            <ol className="relative grid auto-rows-fr
              grid-cols-1 gap-5 lg:grid-cols-5 lg:gap-4">


              {reviewSteps.map(
                ({ icon: Icon, title, description }, index) => (

                  <li
                    key={title}
                    className="group relative flex h-full
                    min-w-0 items-start gap-3 sm:gap-5
                    lg:flex-col lg:items-center lg:gap-0"
                  >


                    {/* Mobile Vertical Connector */}

                    {index < reviewSteps.length - 1 && (

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute
                        -bottom-5 left-6 top-12 w-px
                        bg-[#9BCBC1] sm:left-8 sm:top-16
                        lg:hidden"
                      />

                    )}


                    {/* REVIEW ICON */}

                    <div className="relative z-10 flex h-12 w-12
                      shrink-0 items-center justify-center
                      rounded-full border-4 border-[#F2F8F7]
                      bg-[#0F766E] text-white shadow-md
                      transition-all duration-500
                      motion-safe:group-hover:scale-110
                      group-hover:bg-[#10343A]
                      sm:h-16 sm:w-16">

                      <Icon
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className="h-5 w-5 sm:h-6 sm:w-6"
                      />

                    </div>


                    {/* STEP CONTENT */}

                    <div className="relative flex h-full w-full
                      min-w-0 flex-1 flex-col overflow-hidden
                      rounded-xl border border-[#D5E5E2]
                      bg-white p-4 shadow-sm
                      transition-all duration-500 ease-out
                      motion-safe:group-hover:-translate-y-1
                      group-hover:border-[#0F766E]/40
                      group-hover:shadow-lg sm:p-5
                      lg:mt-5 lg:p-4 lg:text-center">


                      {/* Step Number */}

                      <span className="text-xs font-semibold
                        uppercase tracking-[0.15em]
                        text-[#0F766E]">

                        Step {String(index + 1).padStart(2, "0")}

                      </span>


                      {/* Review Step Title */}

                      <h3 className="mt-3 text-base font-bold
                        leading-6 text-[#10343A]
                        transition-colors duration-300
                        group-hover:text-[#0F766E]
                        lg:flex lg:min-h-[72px]
                        lg:items-center lg:justify-center">

                        {title}

                      </h3>


                      {/* Animated Divider */}

                      <div className="mt-3 h-[2px] w-8
                        rounded-full bg-[#0F766E]
                        transition-all duration-500
                        group-hover:w-14 lg:mx-auto"
                      />


                      {/* Review Description */}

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

    </div>

  );

}