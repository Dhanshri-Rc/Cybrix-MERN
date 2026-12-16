import { useEffect, useRef } from "react";
import Link from "@/compat/link";

import {
  BookCopy,
  Shield,
  FileText,
  ArrowRight,
} from "lucide-react";


// COPYRIGHT INFORMATION

const copyrightInfo = [
  {
    icon: BookCopy,
    title: "What Can Be Copyrighted?",
    description:
      "Copyright protects original works of authorship including literary, dramatic, musical, and artistic works, such as poetry, novels, movies, songs, computer software, and architecture.",
  },
  {
    icon: Shield,
    title: "Protection & Rights",
    description:
      "Registration provides a public record of your ownership and is required before you can file an infringement suit in court. It grants you exclusive rights to reproduce, distribute, and display your work.",
  },
  {
    icon: FileText,
    title: "Our Filing Service",
    description:
      "We handle the entire application process, from preparing the forms and submitting the deposit materials to corresponding with the Copyright Office, making the process seamless for you.",
  },
];


export default function CopyrightPage() {

  const pageRef = useRef(null);


  // SCROLL REVEAL ANIMATION

  useEffect(() => {

    const page = pageRef.current;

    if (!page || !("IntersectionObserver" in window)) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const elements = page.querySelectorAll("[data-copyright-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("copyright-visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.1,
      }
    );

    elements.forEach((element) => {

      element.classList.add("copyright-pending");

      observer.observe(element);

    });

    return () => {

      observer.disconnect();

      elements.forEach((element) => {

        element.classList.remove(
          "copyright-pending",
          "copyright-visible"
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
            src="/copyright-hero.png"
            alt="Copyright protection and creative intellectual property"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ease-out motion-safe:group-hover:scale-105"
          />

        </div>


        {/* Hero Overlay */}

        <div className="absolute inset-0 bg-[#092F35]/65" />


        {/* Hero Content */}

        <div className="container relative z-10 mx-auto px-5 md:px-6">

          <div className="copyright-hero-content mx-auto max-w-4xl">

            <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#5EEAD4] md:text-sm">

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

              Create · Protect · Preserve

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

            </span>


            <h1 className="mt-5 text-3xl font-bold tracking-tight !text-white sm:text-4xl md:text-5xl lg:text-6xl">

              Copyright Services

            </h1>


            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/90 md:text-lg">

              We provide expert assistance to ensure your original
              literary, artistic, and musical works are legally
              protected from unauthorized use.

            </p>

          </div>

        </div>

      </section>


      {/* ==================================
             PROTECT YOUR CREATIONS
      ================================== */}

    {/* PROTECT YOUR CREATIONS SECTION */}

<section className="w-full bg-white py-8 md:py-10">

  <div className="container mx-auto max-w-6xl px-5 md:px-6">

    <div className="grid items-center gap-6 md:grid-cols-[45%_1fr] lg:gap-10">

      {/* LEFT SIDE IMAGE */}

      <div
        data-copyright-reveal
        className="group relative mx-auto w-full max-w-lg"
      >

        {/* Background Decoration */}

        <div className="absolute -bottom-2 -left-2 hidden h-24 w-24 rounded-xl bg-[#D1F2E8] md:block" />

        {/* Main Image */}

        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#F2F8F7] shadow-md">

          <img
            src="/copyright-registration.jpg"
            alt="Copyright registration and creative works"
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-in-out motion-safe:group-hover:scale-105"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10343A]/10 to-transparent" />

        </div>

      </div>


      {/* RIGHT SIDE CONTENT */}

      <div
        data-copyright-reveal
        className="flex min-w-0 flex-col justify-center text-center md:text-left"
      >

        {/* Small Heading */}

        <div className="flex items-center justify-center gap-2 md:justify-start">

          <span className="h-[2px] w-6 shrink-0 bg-[#0F766E]" />

          <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">

            Protect Your Creations

          </span>

        </div>


        {/* Main Heading */}

        <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-[#10343A] lg:text-3xl">

          Secure Your{" "}

          <span className="text-[#0F766E]">
            Creative Works
          </span>

        </h2>


        {/* Divider */}

        <div className="mx-auto mt-3 h-[3px] w-10 rounded-full bg-[#0F766E] md:mx-0" />


        {/* Description */}

        <p className="mt-3 text-sm leading-7 text-muted-foreground md:text-base">

          Safeguard your literary, artistic, and musical
          creations with formal copyright registration.
          We provide expert assistance to ensure your
          original works are legally protected from
          unauthorized use.

        </p>


        {/* Registration Button */}

        <div className="mt-4 flex justify-center md:justify-start">

          <Link
            href="/contact-us"
            className="group/btn inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 motion-safe:hover:-translate-y-1 hover:bg-[#115E59] hover:shadow-md"
          >

            Register Your Copyright

            <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 motion-safe:group-hover/btn:translate-x-1" />

          </Link>

        </div>

      </div>

    </div>

  </div>

</section>


      {/* ==================================
          UNDERSTANDING COPYRIGHT PROTECTION
      ================================== */}

      <section className="w-full bg-[#F2F8F7] py-8 md:py-10">

        <div className="container mx-auto max-w-6xl px-5 md:px-6">


          {/* SECTION HEADING */}

          <div
            data-copyright-reveal
            className="mx-auto max-w-2xl text-center"
          >

            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">

              Know Your Intellectual Property Rights

            </span>


            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#10343A] md:text-3xl">

              Understanding Copyright Protection

            </h2>


            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted-foreground">

              Learn about the key aspects of securing your
              intellectual property.

            </p>


            <div className="mx-auto mt-3 h-[3px] w-10 rounded-full bg-[#0F766E]" />

          </div>


          {/* COPYRIGHT INFORMATION CARDS */}

          <div className="mt-6 grid auto-rows-fr grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">

            {copyrightInfo.map((item) => (

              <div
                key={item.title}
                data-copyright-reveal
                className="h-full min-w-0"
              >

                <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#D5E5E2] bg-white p-4 shadow-sm transition-all duration-300 ease-out motion-safe:hover:-translate-y-1.5 hover:border-[#0F766E]/40 hover:shadow-lg md:p-5">


                  {/* Decorative Circle */}

                  <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-[#0F766E]/5 transition-transform duration-500 motion-safe:group-hover:scale-150" />


                  {/* CARD ICON */}

                  <div className="relative mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-[#D1F2E8] text-[#0F766E] transition-all duration-300 motion-safe:group-hover:scale-105 group-hover:bg-[#0F766E] group-hover:text-white">

                    <item.icon className="h-5 w-5" />

                  </div>


                  {/* CARD TITLE */}

                  <h3 className="text-base font-bold leading-6 text-[#10343A] transition-colors duration-300 group-hover:text-[#0F766E]">

                    {item.title}

                  </h3>


                  {/* CARD DESCRIPTION */}

                  <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">

                    {item.description}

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