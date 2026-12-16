import { useEffect, useRef } from "react";
import Link from "@/compat/link";

import {
  FileText,
  Search,
  Edit,
  ShieldCheck,
  ArrowRight,
  Lightbulb,
} from "lucide-react";


// PATENT SERVICES DATA

const patentServices = [
  {
    icon: Search,
    title: "Patentability Search",
    description:
      "Conducting thorough prior art searches to assess the novelty and non-obviousness of your invention.",
  },
  {
    icon: Edit,
    title: "Patent Drafting",
    description:
      "Preparing a detailed and robust patent application that meets all statutory requirements.",
  },
  {
    icon: FileText,
    title: "Filing & Prosecution",
    description:
      "Managing the entire filing process and responding to office actions from the patent office.",
  },
  {
    icon: ShieldCheck,
    title: "Maintenance & Litigation",
    description:
      "Assisting with annuity payments to maintain your patent and providing support for infringement cases.",
  },
];


export default function PatentPage() {

  const pageRef = useRef(null);


  // SCROLL REVEAL ANIMATION

  useEffect(() => {

    const page = pageRef.current;

    if (!page || !("IntersectionObserver" in window)) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const elements = page.querySelectorAll("[data-patent-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("patent-visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.1,
      }
    );

    elements.forEach((element) => {

      element.classList.add("patent-pending");

      observer.observe(element);

    });

    return () => {

      observer.disconnect();

      elements.forEach((element) => {

        element.classList.remove(
          "patent-pending",
          "patent-visible"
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
      src="/patent-hero.png"
      alt="Patent documentation and engineering innovation"
      fetchPriority="high"
      className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ease-out motion-safe:group-hover:scale-105"
    />

  </div>

  {/* Hero Overlay */}

  <div className="absolute inset-0 bg-[#092F35]/60" />

  {/* Hero Content */}

  <div className="container relative z-10 mx-auto px-5 md:px-6">

    <div className="patent-hero-content mx-auto max-w-4xl">

      <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#5EEAD4] md:text-sm">

        <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

        Innovate · Protect · Empower

        <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

      </span>

      <h1 className="mt-5 text-3xl font-bold tracking-tight !text-white sm:text-4xl md:text-5xl lg:text-6xl">

        Patent Services

      </h1>

      <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/90 md:text-lg">

        Secure exclusive rights to your inventions with
        our comprehensive patent services.

      </p>

    </div>

  </div>

</section>


      {/* ==================================
            PROTECT YOUR INVENTIONS
      ================================== */}

      <section className="w-full bg-white py-8 md:py-10">

        <div className="container mx-auto max-w-6xl px-5 md:px-6">

          <div className="grid items-center gap-6 md:grid-cols-2 lg:gap-10">


            {/* LEFT SIDE CONTENT */}

            <div
              data-patent-reveal
              className="flex flex-col justify-center text-center md:text-left"
            >

              {/* Small Heading */}

              <div className="flex items-center justify-center gap-2 md:justify-start">

                <span className="h-[2px] w-6 bg-[#0F766E]" />

                <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">

                  Intellectual Property Protection

                </span>

              </div>


              {/* Main Heading */}

              <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-[#10343A] lg:text-3xl">

                Protect Your{" "}

                <span className="text-[#0F766E]">

                  Inventions

                </span>

              </h2>


              <div className="mx-auto mt-3 h-[3px] w-10 rounded-full bg-[#0F766E] md:mx-0" />


              {/* Description */}

              <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base">

                From initial search and drafting to filing and
                prosecution, our experienced team guides you
                through every step of the complex patenting
                process to protect your valuable intellectual
                property.

              </p>


              {/* Consultation Button */}

              <div className="mt-5 flex justify-center md:justify-start">

                <Link
                  href="/contact-us"
                  className="group/btn inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 motion-safe:hover:-translate-y-1 hover:bg-[#115E59] hover:shadow-md"
                >

                  Consult a Patent Expert

                  <ArrowRight className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover/btn:translate-x-1" />

                </Link>

              </div>

            </div>


            {/* RIGHT SIDE IMAGE */}

            <div
              data-patent-reveal
              className="group relative"
            >

              {/* Background Decoration */}

              <div className="absolute -bottom-2 -right-2 hidden h-28 w-28 rounded-xl bg-[#D1F2E8] md:block" />


              {/* Main Image */}

              <div className="relative h-[240px] w-full overflow-hidden rounded-xl bg-[#F2F8F7] shadow-md sm:h-[280px] md:h-[320px]">

           <img
  src="/patent-law.png"
  alt="Patent law and intellectual property protection"
  loading="lazy"
  className="h-full w-full object-cover object-center transition-transform duration-700 ease-in-out motion-safe:group-hover:scale-105"
/>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10343A]/10 to-transparent" />

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ==================================
               OUR PATENT PROCESS
      ================================== */}

      <section className="w-full bg-[#F2F8F7] py-8 md:py-10">

        <div className="container mx-auto max-w-6xl px-5 md:px-6">


          {/* SECTION HEADING */}

          <div
            data-patent-reveal
            className="mx-auto max-w-2xl text-center"
          >

            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">

              From Innovation to Protection

            </span>


            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#10343A] md:text-3xl">

              Our Patent Process

            </h2>


            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted-foreground">

              We offer end-to-end support to transform your
              innovative ideas into protected assets.

            </p>


            <div className="mx-auto mt-3 h-[3px] w-10 rounded-full bg-[#0F766E]" />

          </div>


          {/* PATENT SERVICE CARDS */}

          <div className="mt-6 grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

            {patentServices.map((service, index) => (

              <div
                key={service.title}
                data-patent-reveal
                className="h-full min-w-0"
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
              >

                <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#D5E5E2] bg-white p-4 shadow-sm transition-all duration-300 ease-out motion-safe:hover:-translate-y-1.5 hover:border-[#0F766E]/40 hover:shadow-lg md:p-5">


                  {/* Decorative Circle */}

                  <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-[#0F766E]/5 transition-transform duration-500 motion-safe:group-hover:scale-150" />


                  {/* ICON AND STEP NUMBER */}

                  <div className="relative mb-4 flex items-center justify-between">

                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#D1F2E8] text-[#0F766E] transition-all duration-300 motion-safe:group-hover:scale-105 group-hover:bg-[#0F766E] group-hover:text-white">

                      <service.icon className="h-5 w-5" />

                    </div>


                    <span className="text-3xl font-bold text-[#0F766E]/15 transition-colors duration-300 group-hover:text-[#0F766E]/30">

                      {String(index + 1).padStart(2, "0")}

                    </span>

                  </div>


                  {/* SERVICE TITLE */}

                  <h3 className="text-base font-bold leading-6 text-[#10343A] transition-colors duration-300 group-hover:text-[#0F766E]">

                    {service.title}

                  </h3>


                  {/* SERVICE DESCRIPTION */}

                  <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">

                    {service.description}

                  </p>


                  {/* CARD FOOTER */}

                  <div className="mt-4 border-t border-[#E5EEEC] pt-3">

                    <Link
                      href="/contact-us"
                      className="group/link flex items-center justify-between gap-2 text-sm font-semibold text-[#0F766E] transition-colors duration-300 hover:text-[#10343A]"
                    >

                      Enquire Now

                      <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 motion-safe:group-hover/link:translate-x-1" />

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


   

  

    </div>

  );

}