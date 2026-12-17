import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";

import { ArrowRight } from "lucide-react";
import Image from "@/compat/image";
import Link from "@/compat/link";
import { Button } from "@/components/ui/button";


// ==========================================
// IPR SERVICES DATA
// ==========================================

const iprServices = [
  {
    title: "Patent Filing",
    description:
      "End-to-end assistance with provisional and complete patent applications, both nationally and internationally.",
    href: "/ipr-services/patent",
    imageSrc: "/photo-1589254065878-42c9da997008.jpg",
    imageHint: "invention patent",
  },
  {
    title: "Trademark Registration",
    description:
      "Secure your brand and identity with our expert trademark registration and advisory services.",
    href: "/ipr-services/trademark",
    imageSrc: "/photo5.jpg",
    imageHint: "brand logo",
  },
  {
    title: "Copyright Protection",
    description:
      "Ensure your creative and academic works are protected from unauthorized use with formal copyright registration.",
    href: "/ipr-services/copyright",
    imageSrc: "/photo-1589998059171-988d887df646.jpg",
    imageHint: "creative work",
  },
];


// ==========================================
// IPR SERVICES PAGE
// ==========================================

export default function IprServicesPage() {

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

          <Image
            src="/Intellectual Property Rights Office Scene.png"
            alt="IPR Services"
            data-ai-hint="legal documents"
            fill
            className="object-cover object-center
            transition-transform duration-1000
            ease-in-out motion-safe:group-hover/hero:scale-105"
          />

        </div>


        {/* Hero Overlay */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0
          bg-gradient-to-r from-[#092F35]/65
          via-[#092F35]/60 to-[#092F35]/65
          transition-opacity duration-700
          group-hover/hero:opacity-95"
        />


        {/* HERO CONTENT */}

        <div className="container relative z-10
          mx-auto px-5 md:px-6">

          <div className="ipr-hero-content mx-auto
            max-w-5xl text-center">


            {/* Small Heading */}

            <div className="ipr-hero-label inline-flex
              items-center justify-center gap-3
              text-xs font-semibold uppercase
              tracking-[0.2em] text-[#5EEAD4] md:text-sm">

              <span className="hidden h-px w-8
                bg-[#5EEAD4] transition-all duration-700
                group-hover/hero:w-12 sm:block"
              />

              Protect · Innovate · Grow

              <span className="hidden h-px w-8
                bg-[#5EEAD4] transition-all duration-700
                group-hover/hero:w-12 sm:block"
              />

            </div>


            {/* Main Heading */}

            <h1 className="ipr-hero-title mt-5 text-3xl
              font-bold leading-tight tracking-tight
              !text-white sm:text-4xl md:text-5xl
              lg:text-6xl">

              Intellectual Property{" "}

              <span className="text-[#86E3CD]
                transition-colors duration-500
                group-hover/hero:text-[#B7F7E6]">

                Rights

              </span>

            </h1>


            {/* Original Description */}

            <p className="ipr-hero-description mx-auto
              mt-5 max-w-3xl text-base leading-relaxed
              text-white/90 md:text-lg">

              Protecting your novel ideas and research is
              paramount. We offer comprehensive IPR services
              to safeguard your innovations and creative works.

            </p>

          </div>

        </div>

      </section>


      {/* =====================================
                  WHY IPR MATTERS
      ===================================== */}

      <section className="w-full bg-white py-8 md:py-12">

        <div className="container mx-auto max-w-6xl
          px-5 md:px-6">

          <div className="grid items-stretch gap-7
            md:grid-cols-2 lg:gap-10">


            {/* LEFT SIDE IMAGE */}

            <div className="group relative min-h-[260px]
              w-full sm:min-h-[320px] md:min-h-[340px]">


              {/* Decorative Background */}

              <div
                aria-hidden="true"
                className="absolute -bottom-2 -left-2
                hidden h-32 w-32 rounded-xl
                bg-[#D1F2E8] transition-transform
                duration-500
                motion-safe:group-hover:-translate-x-1
                motion-safe:group-hover:translate-y-1
                md:block"
              />


              {/* Main Image Container */}

              <div className="absolute inset-0 overflow-hidden
                rounded-xl shadow-md transition-all
                duration-500 ease-out
                motion-safe:group-hover:-translate-y-1
                group-hover:shadow-xl">

                <Image
                  src="/photo-1600880292203-757bb62b4baf.jpg"
                  alt="Innovation"
                  data-ai-hint="team innovation"
                  fill
                  className="object-cover object-center
                  transition-transform duration-700
                  ease-in-out
                  motion-safe:group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute
                  inset-0 bg-gradient-to-t
                  from-[#10343A]/10 to-transparent"
                />

              </div>

            </div>


            {/* RIGHT SIDE CONTENT */}

            <div className="flex min-w-0 flex-col
              justify-center text-center md:text-left">


              {/* Small Heading */}

              <div className="flex items-center
                justify-center gap-2 md:justify-start">

                <span className="h-[2px] w-6
                  bg-[#0F766E]"
                />

                <span className="text-xs font-semibold
                  uppercase tracking-wider text-[#0F766E]">

                  Why IPR Matters

                </span>

              </div>


              {/* Main Heading */}

              <h2 className="mt-3 text-2xl font-bold
                leading-tight tracking-tight
                text-[#10343A] sm:text-3xl lg:text-4xl">

                Turn Your Ideas into{" "}

                <span className="text-[#0F766E]">

                  Protected Assets

                </span>

              </h2>


              {/* Heading Divider */}

              <div className="mx-auto mt-4 h-[3px]
                w-10 rounded-full bg-[#0F766E]
                md:mx-0"
              />


              {/* Original Description */}

              <p className="mt-4 text-left text-sm
                font-normal leading-7 text-[#52676B]
                md:text-[15px] md:leading-[1.8]">

                In today's competitive landscape, protecting
                your intellectual property is not just a legal
                formality—it's a strategic necessity. Securing
                patents, trademarks, and copyrights provides
                you with exclusive rights, deters infringement,
                and adds significant value to your personal
                or organizational portfolio. Our expert team
                is dedicated to helping you navigate the
                complexities of IPR, ensuring your hard-earned
                innovations are fully protected.

              </p>


              {/* Consultation Button */}

              <div className="mt-6 flex justify-center
                md:justify-start">

                <Button
                  asChild
                  size="lg"
                  className="group/btn h-auto w-fit
                  max-w-full rounded-lg !bg-[#0F766E]
                  px-5 py-3 text-sm font-semibold
                  !text-white transition-all duration-300
                  ease-out motion-safe:hover:-translate-y-1
                  hover:!bg-[#115E59] hover:shadow-md
                  focus-visible:ring-2
                  focus-visible:ring-[#0F766E]"
                >

                  <Link href="/contact-us">

                    Consult an IPR Expert

                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                      className="ml-2 shrink-0
                      transition-transform duration-300
                      motion-safe:group-hover/btn:translate-x-1"
                    />

                  </Link>

                </Button>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
                 CORE IPR SERVICES
      ===================================== */}

      <section className="relative w-full
        bg-[#F2F8F7] py-10 md:py-14">

        <div className="container mx-auto max-w-6xl
          px-5 md:px-6">


          {/* SECTION HEADING */}

          <div className="mx-auto max-w-3xl text-center">

            <div className="flex items-center
              justify-center gap-3">

              <span className="h-px w-7 bg-[#0F766E]" />

              <span className="text-xs font-semibold
                uppercase tracking-[0.18em]
                text-[#0F766E]">

                Intellectual Property Protection

              </span>

              <span className="h-px w-7 bg-[#0F766E]" />

            </div>


            <h2 className="mt-3 text-2xl font-bold
              tracking-tight text-[#10343A]
              sm:text-3xl lg:text-4xl">

              Our Core{" "}

              <span className="text-[#0F766E]">

                IPR Services

              </span>

            </h2>


            <p className="mx-auto mt-3 max-w-2xl
              text-sm leading-7 text-[#52676B]
              md:text-base">

              We offer a specialized range of services
              to cover all your intellectual property needs.

            </p>


            <div className="mx-auto mt-4 h-[3px]
              w-12 rounded-full bg-[#0F766E]"
            />

          </div>


          {/* =====================================
                    SERVICE CARDS
          ===================================== */}

          <div className="mt-8 grid grid-cols-1
            items-stretch gap-5 md:grid-cols-3
            lg:gap-6">

            {iprServices.map((service, index) => (

              <Card
                key={service.title}
                className="group/card relative flex h-full
                min-w-0 flex-col overflow-hidden
                rounded-xl border border-[#D5E5E2]
                bg-white shadow-sm transition-all
                duration-500 ease-out
                motion-safe:hover:-translate-y-1.5
                hover:border-[#0F766E]/40
                hover:shadow-xl"
              >


                {/* SERVICE IMAGE */}

                <div className="relative h-[210px]
                  w-full shrink-0 overflow-hidden
                  md:h-[190px] lg:h-[220px]">

                  <Image
                    src={service.imageSrc}
                    alt={service.title}
                    data-ai-hint={service.imageHint}
                    fill
                    className="object-cover object-center
                    transition-transform duration-700
                    ease-in-out
                    motion-safe:group-hover/card:scale-105"
                  />


                  {/* Image Overlay */}

                  <div className="pointer-events-none
                    absolute inset-0 bg-gradient-to-t
                    from-[#10343A]/60 via-transparent
                    to-transparent transition-opacity
                    duration-500
                    group-hover/card:opacity-80"
                  />


                  {/* Service Number */}

                  <div className="absolute bottom-4
                    left-4 flex h-10 w-10 items-center
                    justify-center rounded-lg
                    border border-white/30 bg-[#10343A]/65
                    text-sm font-semibold text-white
                    backdrop-blur-sm transition-colors
                    duration-300
                    group-hover/card:bg-[#0F766E]">

                    {String(index + 1).padStart(2, "0")}

                  </div>

                </div>


                {/* CARD HEADER */}

                <CardHeader className="space-y-0
                  px-5 pb-3 pt-5">


                  {/* Service Title */}

                  <CardTitle className="text-lg font-bold
                    leading-6 text-[#10343A]
                    transition-colors duration-300
                    group-hover/card:text-[#0F766E]
                    lg:text-xl">

                    {service.title}

                  </CardTitle>


                  {/* Animated Divider */}

                  <div className="mt-3 h-[2px] w-8
                    rounded-full bg-[#0F766E]
                    transition-all duration-500
                    group-hover/card:w-16"
                  />

                </CardHeader>


                {/* CARD CONTENT */}

                <CardContent className="flex flex-1
                  flex-col px-5 pb-5 pt-0">

                  <p className="text-sm font-normal
                    leading-7 text-[#52676B]">

                    {service.description}

                  </p>

                </CardContent>


                {/* CARD FOOTER */}

                <CardFooter className="mt-auto px-5
                  pb-5 pt-0">

                  <div className="w-full border-t
                    border-[#E5EEEC] pt-4">

                    <Button
                      asChild
                      variant="link"
                      className="group/btn h-auto w-fit
                      justify-start rounded-md p-0
                      text-sm font-semibold
                      !text-[#0F766E]
                      hover:!text-[#10343A]
                      hover:no-underline"
                    >

                      <Link href={service.href}>

                        Learn More

                        <ArrowRight
                          size={17}
                          aria-hidden="true"
                          className="ml-2 shrink-0
                          transition-transform duration-300
                          motion-safe:group-hover/btn:translate-x-1"
                        />

                      </Link>

                    </Button>

                  </div>

                </CardFooter>


                {/* Animated Bottom Border */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute
                  bottom-0 left-0 h-[3px] w-0
                  bg-[#0F766E] transition-all duration-500
                  group-hover/card:w-full"
                />

              </Card>

            ))}

          </div>

        </div>

      </section>

    </div>

  );

}