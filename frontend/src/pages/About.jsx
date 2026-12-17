import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import DOMPurify from "dompurify";

import { useAsyncValue } from "@/compat/async";
import { getPageContent } from "@/services/cmsService";

import {
  ArrowRight,
  Target,
  Eye,
  Presentation,
  BookOpen,
  GraduationCap,
} from "lucide-react";


// ==========================================
// PAGE METADATA
// ==========================================

export const metadata = {
  title: "About Us",
  description:
    "Learn about Cybrix's mission to advance knowledge and foster innovation by connecting the brightest minds from around the globe through conference management, publications, and PhD services.",
  keywords: [
    "about us",
    "mission",
    "vision",
    "academic services",
    "conference management",
  ],
};


// ==========================================
// CMS CONTENT
// ==========================================

async function getAboutContent() {

  const result = await getPageContent("about");

  if (result.success) {
    return result.content;
  }

  return "<p>Error loading content. Please try again later.</p>";

}


// ==========================================
// HERO IMAGES
// ==========================================

const bannerImages = [
  {
    src: "/about-hero.png",
    alt: "Academic Research Collaboration",
  },
  {
    src: "/about-team.png",
    alt: "Academic Conference",
  },
];


// ==========================================
// MISSION AND VISION
// ==========================================

const principles = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To provide a premier platform for researchers, academics, and industry professionals to present and discuss the most recent innovations, trends, and concerns in various fields of study, fostering a collaborative environment for the advancement of knowledge.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be a leading global facilitator of scientific and technological innovation, recognized for our commitment to quality, integrity, and the dissemination of high-impact research that addresses the challenges of today and shapes the world of tomorrow.",
  },
];


// ==========================================
// SERVICES DATA
// ==========================================

const services = [
  {
    icon: Presentation,
    href: "/conference",
    photo: "/photo-1523580494863-6f3031224c94.jpg",
    label: "Explore conferences",
    title: "Conference Management",
    description:
      "End-to-end support for organizing successful academic conferences and events.",
  },
  {
    icon: BookOpen,
    href: "/publications",
    photo: "/photo-1456513080510-7bf3a84b82f8.jpg",
    label: "Explore publications",
    title: "Publications Consultancy",
    description:
      "Expert assistance with manuscript preparation and publishing in high-impact journals.",
  },
  {
    icon: GraduationCap,
    href: "/research-support",
    photo: "/photo-1543269865-cbf427effbad.jpg",
    label: "Explore research support",
    title: "PhD Services",
    description:
      "Comprehensive support and guidance throughout your entire PhD journey.",
  },
];


// ==========================================
// ABOUT PAGE
// ==========================================

export default function AboutPage() {

  const content = useAsyncValue(
    getAboutContent,
    "<p>Loading content...</p>"
  );

  const [currentImage, setCurrentImage] = useState(0);


  // ORIGINAL HERO CAROUSEL LOGIC

  useEffect(() => {

    const interval = setInterval(() => {

      setCurrentImage(
        (prev) => (prev + 1) % bannerImages.length
      );

    }, 3000);

    return () => clearInterval(interval);

  }, []);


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

        {/* Background Images */}

        <div className="absolute inset-0 overflow-hidden">

          {bannerImages.map((image, index) => (

            <div
              key={image.src}
              className={`absolute inset-0 transition-opacity
                duration-1000 ease-in-out
                motion-reduce:transition-none
                ${
                  currentImage === index
                    ? "opacity-100"
                    : "opacity-0"
                }`}
            >

              <img
                src={image.src}
                alt={image.alt}
                aria-hidden="true"
                fetchPriority={index === 0 ? "high" : "auto"}
                className="h-full w-full object-cover
                object-[center_35%]
                transition-transform duration-1000
                ease-in-out
                motion-safe:group-hover/hero:scale-105"
              />

            </div>

          ))}

        </div>


        {/* Hero Overlay */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0
          bg-gradient-to-r from-[#092F35]/65
          via-[#092F35]/60 to-[#092F35]/65"
        />


        {/* Hero Content */}

        <div className="container relative z-10 mx-auto px-5 md:px-6">

          <div className="about-hero-content mx-auto max-w-4xl">


            {/* Small Heading */}

            <span className="inline-flex items-center gap-3
              text-xs font-semibold uppercase
              tracking-[0.2em] text-[#5EEAD4] md:text-sm">

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

              Connect · Collaborate · Innovate

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

            </span>


            {/* Main Heading */}

            <h1 className="mt-5 text-3xl font-bold leading-tight
              tracking-tight !text-white sm:text-4xl
              md:text-5xl lg:text-6xl">

              About{" "}

              <span className="text-[#86E3CD]">

                Cybrix

              </span>

            </h1>


            {/* Description */}

            <p className="mx-auto mt-5 max-w-3xl
              text-base leading-relaxed text-white/90
              md:text-lg">

              Discover our mission to advance knowledge
              and foster innovation by connecting the
              brightest minds from around the globe.

            </p>

          </div>

        </div>

      </section>


      {/* =====================================
                    WHO WE ARE
      ===================================== */}

      <section className="w-full bg-white py-8 md:py-12">

        <div className="container mx-auto max-w-6xl px-5 md:px-6">

          <div className="grid items-stretch gap-7
            md:grid-cols-2 lg:gap-12">


            {/* LEFT SIDE IMAGE */}

            <div className="group relative min-h-[260px]
              w-full sm:min-h-[300px] md:min-h-0">


              {/* Decorative Background */}

              <div
                aria-hidden="true"
                className="absolute -bottom-2 -left-2
                hidden h-28 w-28 rounded-xl
                bg-[#D1F2E8] md:block"
              />


              {/* Main Image */}

              <div className="absolute inset-0 overflow-hidden
                rounded-xl shadow-md">

                <img
                  src="/Collaborative Teamwork Around a Laptop.png"
                  alt="A team collaborating around a laptop"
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

            <div className="flex min-w-0 flex-col
              justify-center text-center md:text-left">


              {/* Small Heading */}

              <div className="flex items-center justify-center
                gap-2 md:justify-start">

                <span className="h-[2px] w-6 bg-[#0F766E]" />

                <span className="text-xs font-semibold uppercase
                  tracking-wider text-[#0F766E]">

                  About Our Organization

                </span>

              </div>


              {/* Main Heading */}

              <h2 className="mt-3 text-2xl font-bold
                leading-tight tracking-tight text-[#10343A]
                sm:text-3xl lg:text-4xl">

                Who{" "}

                <span className="text-[#0F766E]">

                  We Are

                </span>

              </h2>


              {/* Heading Divider */}

              <div className="mx-auto mt-3 h-[3px] w-10
                rounded-full bg-[#0F766E] md:mx-0"
              />


              {/* ORIGINAL CMS CONTENT */}

              <div
                className="prose prose-sm mt-4 max-w-none
                break-words text-sm leading-7
                text-muted-foreground
                prose-p:my-2 prose-p:leading-7
                prose-img:h-auto prose-img:max-w-full
                prose-img:rounded-lg
                prose-a:break-all"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(content || ""),
                }}
              />


              {/* ORIGINAL ADDITIONAL CONTENT */}

             


              {/* CONTACT BUTTON */}

              <div className="mt-5 flex justify-center md:justify-start">

                <Link
                  to="/contact-us"
                  className="group/btn inline-flex w-fit
                  items-center justify-center gap-2
                  rounded-lg bg-[#0F766E] px-5 py-2.5
                  text-sm font-semibold !text-white
                  transition-all duration-300
                  motion-safe:hover:-translate-y-1
                  hover:bg-[#115E59] hover:shadow-md
                  focus-visible:ring-2
                  focus-visible:ring-[#0F766E]
                  focus-visible:ring-offset-2"
                >

                  Contact Us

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
            MISSION AND VISION
===================================== */}

<section className="relative w-full bg-white py-8 md:py-12">

  <div className="container mx-auto max-w-6xl px-5 md:px-6">

    <div className="grid items-stretch overflow-hidden
      rounded-2xl border border-[#D5E5E2]
      md:grid-cols-2">

      {principles.map(
        ({ icon: Icon, title, description }, index) => (

          <article
            key={title}
            className={`group relative flex min-w-0
              flex-col overflow-hidden px-6 py-7
              sm:px-8 md:py-9 lg:px-10
              transition-colors duration-500
              ${
                index === 0
                  ? "bg-[#10343A] text-white hover:bg-[#15484B]"
                  : "bg-[#E5F4EF] text-[#10343A] hover:bg-[#D9EEE7]"
              }`}
          >

            {/* Decorative Background Circles */}

            <div
              aria-hidden="true"
              className={`pointer-events-none absolute
                -bottom-28 -right-24 h-72 w-72
                rounded-full border
                transition-transform duration-1000
                motion-safe:group-hover:scale-125
                ${
                  index === 0
                    ? "border-white/10"
                    : "border-[#0F766E]/10"
                }`}
            />

            <div
              aria-hidden="true"
              className={`pointer-events-none absolute
                -bottom-20 -right-16 h-56 w-56
                rounded-full border
                transition-transform duration-700
                motion-safe:group-hover:scale-125
                ${
                  index === 0
                    ? "border-white/10"
                    : "border-[#0F766E]/10"
                }`}
            />


            {/* TOP LABEL AND ICON */}

            <div className="relative flex items-center
              justify-between gap-4">

              <span
                className={`text-xs font-semibold uppercase
                  tracking-[0.18em]
                  ${
                    index === 0
                      ? "text-[#86E3CD]"
                      : "text-[#0F766E]"
                  }`}
              >

                {index === 0
                  ? "01 — Our Purpose"
                  : "02 — Our Direction"}

              </span>


              {/* Large Outline Icon */}

              <Icon
                aria-hidden="true"
                strokeWidth={1.3}
                className={`h-12 w-12 shrink-0
                  transition-transform duration-500
                  motion-safe:group-hover:scale-110
                  md:h-14 md:w-14
                  ${
                    index === 0
                      ? "text-[#86E3CD]"
                      : "text-[#0F766E]"
                  }`}
              />

            </div>


            {/* TITLE */}

            <h2
              className={`relative mt-5 text-2xl
                font-bold tracking-tight md:text-3xl
                ${
                  index === 0
                    ? "!text-white"
                    : "text-[#10343A]"
                }`}
            >

              {title}

            </h2>


            {/* Animated Divider */}

            <div
              className={`relative mt-4 h-[3px]
                w-10 rounded-full
                transition-all duration-500
                group-hover:w-20
                ${
                  index === 0
                    ? "bg-[#86E3CD]"
                    : "bg-[#0F766E]"
                }`}
            />


            {/* ORIGINAL DESCRIPTION */}

            <p
              className={`relative mt-5 flex-1
                text-sm leading-7 md:text-[15px]
                ${
                  index === 0
                    ? "text-white/85"
                    : "text-[#365B59]"
                }`}
            >

              {description}

            </p>

          </article>

        )
      )}

    </div>

  </div>

</section>


      {/* =====================================
                    OUR SERVICES
      ===================================== */}

      <section className="relative w-full bg-white
        py-10 md:py-14">

        <div className="container mx-auto max-w-6xl px-5 md:px-6">


          {/* SECTION HEADING */}

          <div className="mx-auto max-w-3xl text-center">

            <div className="flex items-center justify-center gap-3">

              <span className="h-px w-7 bg-[#0F766E]" />

              <span className="text-xs font-semibold uppercase
                tracking-[0.18em] text-[#0F766E]">

                Academic & Research Support

              </span>

              <span className="h-px w-7 bg-[#0F766E]" />

            </div>


            <h2 className="mt-3 text-2xl font-bold
              tracking-tight text-[#10343A]
              sm:text-3xl lg:text-4xl">

              Our{" "}

              <span className="text-[#0F766E]">

                Services

              </span>

            </h2>


            <p className="mx-auto mt-3 max-w-2xl
              text-sm leading-7 text-muted-foreground
              md:text-base">

              We offer a comprehensive range of services
              to support your research and publication goals.

            </p>


            <div className="mx-auto mt-4 h-[3px] w-12
              rounded-full bg-[#0F766E]"
            />

          </div>


          {/* SERVICE CARDS */}

          <div className="mt-8 grid auto-rows-fr
            grid-cols-1 gap-5 sm:grid-cols-2
            lg:grid-cols-3 lg:gap-6">


            {services.map(
              ({
                icon: Icon,
                title,
                description,
                photo,
                href,
                label,
              }) => (

                <Link
                  key={href}
                  to={href}
                  className="group relative flex h-full
                  min-w-0 flex-col overflow-hidden
                  rounded-xl border border-[#D5E5E2]
                  bg-white shadow-sm transition-all
                  duration-500 ease-out
                  motion-safe:hover:-translate-y-1.5
                  hover:border-[#0F766E]/40
                  hover:shadow-lg
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-[#0F766E]
                  focus-visible:outline-offset-4"
                >


                  {/* SERVICE IMAGE */}

                  <div className="relative h-[180px] w-full
                    shrink-0 overflow-hidden lg:h-[190px]">

                    <img
                      src={photo}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover
                      object-center transition-transform
                      duration-700 ease-in-out
                      motion-safe:group-hover:scale-105"
                    />


                    {/* Image Overlay */}

                    <div className="pointer-events-none absolute
                      inset-0 bg-gradient-to-t
                      from-[#10343A]/25 to-transparent"
                    />

                  </div>


                  {/* CARD CONTENT */}

                  <div className="relative flex flex-1
                    flex-col px-5 pb-5">


                    {/* OVERLAPPING SERVICE ICON */}

                    <div className="relative -mt-6 mb-4 flex
                      h-12 w-12 shrink-0 items-center
                      justify-center rounded-xl
                      bg-[#D1F2E8] text-[#0F766E]
                      ring-4 ring-white shadow-sm
                      transition-all duration-300
                      group-hover:bg-[#0F766E]
                      group-hover:text-white">

                      <Icon
                        size={23}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />

                    </div>


                    {/* Service Title */}

                    <h3 className="text-base font-bold
                      leading-6 text-[#10343A]
                      transition-colors duration-300
                      group-hover:text-[#0F766E]
                      md:text-lg">

                      {title}

                    </h3>


                    {/* Service Description */}

                    <p className="mb-5 mt-3 flex-1
                      text-sm leading-6
                      text-muted-foreground">

                      {description}

                    </p>


                    {/* CARD FOOTER */}

                    <div className="mt-auto border-t
                      border-[#E5EEEC] pt-4">

                      <span className="flex items-center
                        justify-between gap-2 text-sm
                        font-semibold text-[#0F766E]">

                        {label}

                        <ArrowRight
                          size={18}
                          aria-hidden="true"
                          className="shrink-0 transition-transform
                          duration-300
                          motion-safe:group-hover:translate-x-1"
                        />

                      </span>

                    </div>

                  </div>


                  {/* Animated Bottom Border */}

                  <div className="pointer-events-none
                    absolute bottom-0 left-0 h-[3px]
                    w-0 bg-[#0F766E] transition-all
                    duration-500 group-hover:w-full"
                  />

                </Link>

              )
            )}

          </div>

        </div>

      </section>

    </div>

  );

}