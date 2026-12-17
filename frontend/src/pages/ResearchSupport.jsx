import React, { useState } from "react";

import {
  FileText,
  BarChart,
  Search,
  Palette,
  ArrowRight,
  BookOpen,
  Plus,
  Minus,
  Check,
  Headphones,
} from "lucide-react";

import Image from "@/compat/image";
import Link from "@/compat/link";
import hero from  "../../public/research-hero.png"

// Research Support Services

const supportServices = [
  {
    icon: FileText,
    title: "Manuscript Editing & Formatting",
    description:
      "Our expert editors will refine your manuscript for clarity, grammar, and style, ensuring it meets the specific formatting requirements of your target journal.",
  },
  {
    icon: BarChart,
    title: "Statistical Analysis & Consultation",
    description:
      "Get expert help with your data. We offer statistical analysis, data visualization, and consultation to ensure your results are robust and clearly presented.",
  },
  {
    icon: Search,
    title: "Plagiarism Checking",
    description:
      "We provide comprehensive plagiarism checks using industry-leading software to help you identify potential originality concerns before submission.",
  },
  {
    icon: Palette,
    title: "Graphical Abstract & Figure Design",
    description:
      "Enhance the visual appeal and impact of your research with professionally designed graphical abstracts, figures, and charts.",
  },
  {
    icon: BookOpen,
    title: "Journal Selection Assistance",
    description:
      "Navigating the vast number of journals can be daunting. We help you identify the most suitable journals for your manuscript based on scope, impact, and audience.",
  },
];

// Research Highlights

const researchHighlights = [
  "Expert Editorial Support",
  "Research Data Analysis",
  "Publication Guidance",
  "Academic Integrity",
];

export default function ResearchSupportPage() {
  const [activeService, setActiveService] = useState(null);

  const toggleService = (index) => {
    setActiveService((prev) =>
      prev === index ? null : index
    );
  };

  return (
    <div className="overflow-hidden bg-white text-[#10343A]">

      {/* =====================================
                    HERO SECTION
      ===================================== */}

      <section className="relative flex min-h-[340px] w-full items-center justify-center overflow-hidden bg-[#10343A] px-5 py-16 text-center md:min-h-[400px] md:py-20">

        {/* Background Image */}

        <Image
          src={hero}
          alt="Researchers collaborating on academic research"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Background Overlay */}

        <div className="absolute inset-0 bg-[#092F35]/55" />

        {/* Hero Content */}

        <div className="relative z-10 mx-auto w-full max-w-4xl">

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">

            Research{" "}

            <span className="text-[#86E8CC]">
              Support Services
            </span>

          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/95 md:text-lg">

            From manuscript preparation to post-publication,
            we provide comprehensive support to help you
            achieve your research goals.

          </p>

        </div>

      </section>

      {/* =====================================
               RESEARCH INTRODUCTION
      ===================================== */}

      <section className="w-full bg-white py-12 md:py-16 lg:py-20">

        <div className="mx-auto max-w-6xl px-5 sm:px-8">

          <div className="grid items-stretch gap-9 md:grid-cols-2 lg:gap-14">

            {/* LEFT SIDE IMAGE */}

            <div className="group relative isolate min-h-[260px] w-full sm:min-h-[320px] md:min-h-[380px]">

              {/* Decorative Background */}

              <div
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 -z-10 hidden h-36 w-36 rounded-2xl bg-[#C7EFE3] md:block"
              />

              {/* Research Image */}

              <div className="absolute inset-0 overflow-hidden rounded-2xl shadow-md">

                <Image
                  src="/photo-1543269865-cbf427effbad.jpg"
                  alt="Researchers discussing academic work"
                  fill
                  className="object-cover object-center transition-transform duration-700 ease-in-out motion-safe:group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#10343A]/20 via-transparent to-transparent" />

              </div>

            </div>

            {/* RIGHT SIDE CONTENT */}

            <div className="flex min-w-0 flex-col justify-center py-2">

              {/* Section Label */}

              <div className="mb-4 flex items-center gap-3">

                <span className="h-[2px] w-9 bg-[#087568]" />

                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#087568]">

                  Your Research Partner

                </span>

              </div>

              {/* Heading */}

              <h2 className="text-2xl font-bold leading-tight tracking-tight text-[#10343A] sm:text-3xl lg:text-4xl">

                Navigating the Path{" "}

                <span className="text-[#087568]">
                  to Publication
                </span>

              </h2>

              {/* Description */}

              <p className="mt-5 text-[15px] leading-7 text-gray-600 md:text-base">

                The journey from research idea to published
                paper is complex. At Cybrix, we offer a suite
                of specialized support services designed to
                assist you at every stage.

              </p>

              <p className="mt-3 text-[15px] leading-7 text-gray-600 md:text-base">

                Our team of experienced editors, statisticians,
                and publication experts is dedicated to helping
                you produce high-quality, impactful research and
                navigate the submission process with confidence.

              </p>

              {/* Research Highlights */}

              <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">

                {researchHighlights.map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-2.5"
                  >

                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DDF5EE]">

                      <Check
                        size={13}
                        strokeWidth={3}
                        className="text-[#087568]"
                      />

                    </div>

                    <span className="text-sm font-medium text-[#10343A]">

                      {item}

                    </span>

                  </div>

                ))}

              </div>

              {/* Contact Button */}

              <Link
                href="/contact-us"
                className="group mt-7 inline-flex w-fit items-center justify-center gap-3 rounded-lg bg-[#087568] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#10343A] hover:shadow-lg"
              >

                Get Support Today

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
                OUR SUPPORT SERVICES
      ===================================== */}

      <section className="w-full bg-[#F3F9F7] py-12 md:py-16 lg:py-20">

        <div className="mx-auto max-w-6xl px-5 sm:px-8">

          <div className="grid items-start gap-9 lg:grid-cols-[35%_minmax(0,1fr)] lg:gap-14">

            {/* LEFT SIDE HEADING */}

            <div className="min-w-0 lg:pt-4">

              <div className="mb-4 flex items-center gap-3">

                <span className="h-[2px] w-9 bg-[#087568]" />

                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#087568]">

                  What We Offer

                </span>

              </div>

              <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#10343A] lg:text-4xl">

                Our Support{" "}

                <span className="text-[#087568]">
                  Services
                </span>

              </h2>

              <p className="mt-5 text-[15px] leading-7 text-gray-600 md:text-base">

                We offer a range of services to help you
                produce high-quality research and increase
                your chances of publication.

              </p>

              <p className="mt-3 text-[15px] leading-7 text-gray-600 md:text-base">

                Explore our specialized services and choose
                the support that best matches your research
                requirements.

              </p>

              {/* Text Link */}

              <Link
                href="/contact-us"
                className="group mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#087568] transition-colors hover:text-[#10343A]"
              >

                Discuss Your Requirements

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />

              </Link>

            </div>

            {/* RIGHT SIDE SERVICE ACCORDION */}

            <div className="min-w-0 space-y-4">

              {supportServices.map((service, index) => {

                const isOpen = activeService === index;
                const Icon = service.icon;

                return (

                  <div
                    key={service.title}
                    className={`group overflow-hidden rounded-xl border bg-white transition-all duration-300 ${
                      isOpen
                        ? "border-[#087568]/40 shadow-md shadow-[#087568]/5"
                        : "border-[#DCEAE6] hover:border-[#087568]/30 hover:shadow-md"
                    }`}
                  >

                    {/* Accordion Heading */}

                    <button
                      type="button"
                      id={`service-heading-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`service-content-${index}`}
                      onClick={() => toggleService(index)}
                      className="flex w-full items-center gap-3 p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#087568] sm:gap-4 sm:p-5"
                    >

                      {/* Service Icon */}

                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 sm:h-12 sm:w-12 ${
                          isOpen
                            ? "bg-[#087568] text-white"
                            : "bg-[#E4F5EF] text-[#087568] group-hover:bg-[#087568] group-hover:text-white"
                        }`}
                      >

                        <Icon
                          size={22}
                          strokeWidth={1.8}
                        />

                      </div>

                      {/* Service Title */}

                      <span
                        className={`min-w-0 flex-1 text-sm font-semibold leading-6 transition-colors duration-300 sm:text-base ${
                          isOpen
                            ? "text-[#087568]"
                            : "text-[#10343A] group-hover:text-[#087568]"
                        }`}
                      >

                        {service.title}

                      </span>

                      {/* Expand and Collapse Icon */}

                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          isOpen
                            ? "bg-[#087568] text-white"
                            : "bg-[#F0F7F5] text-[#087568] group-hover:bg-[#DDF5EE]"
                        }`}
                      >

                        {isOpen ? (

                          <Minus size={17} />

                        ) : (

                          <Plus size={17} />

                        )}

                      </div>

                    </button>

                    {/* Accordion Content */}

                    <div
                      id={`service-content-${index}`}
                      role="region"
                      aria-labelledby={`service-heading-${index}`}
                      aria-hidden={!isOpen}
                      className={`grid transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >

                      <div className="min-h-0 overflow-hidden">

                        <div className="px-4 pb-5 sm:px-5 sm:pl-[84px]">

                          <p className="border-t border-[#E5EFEC] pt-4 text-sm leading-7 text-gray-600">

                            {service.description}

                          </p>

                        </div>

                      </div>

                    </div>

                  </div>

                );

              })}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
                 CONTACT CTA SECTION
      ===================================== */}

      <section className="w-full bg-white py-12 md:py-16">

        <div className="mx-auto max-w-6xl px-5 sm:px-8">

          <div className="relative isolate overflow-hidden rounded-2xl bg-[#10343A] px-6 py-9 sm:px-10 md:py-12">

            {/* Decorative Background */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full border-[45px] border-[#86E8CC]/10"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 right-24 -z-10 h-56 w-56 rounded-full border-[30px] border-[#86E8CC]/5"
            />

            {/* CTA Content */}

            <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">

              <div className="flex max-w-2xl items-start gap-5">

                {/* Support Icon */}

                <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-[#86E8CC] sm:flex">

                  <Headphones
                    size={30}
                    strokeWidth={1.7}
                  />

                </div>

                <div>

                  <h2 className="text-2xl font-bold leading-tight tracking-tight text-white md:text-3xl">

                    Need Help with Your{" "}

                    <span className="text-[#86E8CC]">
                      Research?
                    </span>

                  </h2>

                  <p className="mt-3 max-w-xl text-sm leading-7 text-[#D0E6E2] md:text-base">

                    Connect with our team to discuss your
                    manuscript, research challenges or
                    publication requirements.

                  </p>

                </div>

              </div>

              {/* CTA Button */}

              <Link
                href="/contact-us"
                className="group inline-flex w-fit shrink-0 items-center justify-center gap-3 rounded-lg bg-[#86E8CC] px-6 py-3.5 text-sm font-semibold text-[#10343A] transition-all duration-300 hover:bg-white hover:shadow-lg"
              >

                Contact Our Team

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />

              </Link>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}