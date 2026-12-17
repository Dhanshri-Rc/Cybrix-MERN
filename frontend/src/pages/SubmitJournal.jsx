import React, { useEffect, useState } from "react";

import JournalSubmissionForm from "@/components/forms/journal-submission-form";

import {
  Globe,
  ShieldCheck,
  Users,
  ArrowRight,
  FileText,
  Check,
  Mail,
} from "lucide-react";

import Image from "@/compat/image";
import Link from "@/compat/link";

// Hero Background Images

const bannerImages = [
  {
    src: "/photo-1455390582262-044cdead277a.jpg",
    alt: "Researcher writing a manuscript",
  },
  {
    src: "/photo-1589998059171-988d887df646.jpg",
    alt: "Open academic book",
  },
];

// Submission Benefits

const submissionBenefits = [
  {
    icon: Globe,
    title: "Maximize Your Impact",
    description:
      "Publish in prestigious, high-impact journals indexed in Scopus and Web of Science. We ensure your research reaches a global audience of innovators and thought leaders.",
  },
  {
    icon: Users,
    title: "Expert End-to-End Support",
    description:
      "From manuscript preparation and journal selection to navigating the complexities of peer review, our expert team provides dedicated support at every stage of your publication journey.",
  },
  {
    icon: ShieldCheck,
    title: "Commitment to Quality",
    description:
      "Your submission will be evaluated by experts in your field through a rigorous, transparent peer-review process, upholding the highest standards of academic integrity.",
  },
];

// Submission Checklist

const submissionChecklist = [
  "Author name and email address",
  "Manuscript title",
  "Submission type and preferred journal",
  "Research abstract",
  "Manuscript in PDF, DOC or DOCX format",
];

export default function SubmitJournalPage() {

  const [activeImage, setActiveImage] = useState(0);

  // Automatic Hero Background Transition

  useEffect(() => {

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (motionPreference.matches) return;

    const interval = setInterval(() => {

      setActiveImage(
        (prev) => (prev + 1) % bannerImages.length
      );

    }, 6000);

    return () => clearInterval(interval);

  }, []);

  return (
    <div className="bg-white text-[#10343A]">

      {/* =====================================
                    HERO SECTION
      ===================================== */}

      <section className="relative flex min-h-[350px] w-full items-center justify-center overflow-hidden bg-[#10343A] px-5 py-16 text-center md:min-h-[420px] md:py-20">

        {/* Background Images */}

        {bannerImages.map((image, index) => (

          <div
            key={image.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              activeImage === index
                ? "opacity-100"
                : "opacity-0"
            }`}
          >

            <Image
              src={image.src}
              alt=""
              fill
              priority
              className="object-cover object-center"
            />

          </div>

        ))}

        {/* Background Overlay */}

        <div className="absolute inset-0 bg-[#092F35]/60" />

        {/* Hero Content */}

        <div className="relative z-10 mx-auto w-full max-w-4xl">

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">

            Submit Your{" "}

            <span className="text-[#86E8CC]">
              Manuscript
            </span>

          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/95 md:text-lg">

            Join a global community of researchers. Share your
            work, get valuable feedback, and make an impact
            on your field.

          </p>

          {/* Hero Button */}

          <a
            href="#submission-form"
            className="group mt-7 inline-flex w-fit items-center justify-center gap-3 rounded-lg bg-[#087568] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#065E54] hover:shadow-lg sm:text-base"
          >

            Start Your Submission

            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />

          </a>

        </div>

      </section>

      {/* =====================================
              MANUSCRIPT SUBMISSION SECTION
      ===================================== */}

      <section className="w-full bg-[#F7FAF9] py-12 md:py-16 lg:py-20">

        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <div className="grid items-start gap-8 lg:grid-cols-[36%_minmax(0,1fr)] lg:gap-10 xl:gap-14">

            {/* =====================================
                    LEFT SIDE INFORMATION
            ===================================== */}

            <aside className="order-2 min-w-0 space-y-8 lg:sticky lg:top-28 lg:order-1">

              {/* Section Heading */}

              <div>

                <div className="mb-3 flex items-center gap-3">

                  <span className="h-[2px] w-8 bg-[#087568]" />

                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#087568]">

                    Author Support

                  </span>

                </div>

                <h2 className="text-2xl font-bold leading-tight tracking-tight text-[#10343A] sm:text-3xl">

                  Why Submit with{" "}

                  <span className="text-[#087568]">
                    Cybrix?
                  </span>

                </h2>

                <p className="mt-4 text-sm leading-7 text-gray-600 md:text-base">

                  We provide the tools and support you need
                  to publish successfully.

                </p>

              </div>

              {/* =====================================
                       SUBMISSION BENEFITS
              ===================================== */}

              <div className="divide-y divide-[#DCE8E5]">

                {submissionBenefits.map((benefit) => (

                  <div
                    key={benefit.title}
                    className="group flex items-start gap-4 py-5 first:pt-0 last:pb-0"
                  >

                    {/* Benefit Icon */}

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DDF5EE] text-[#087568] transition-all duration-300 group-hover:bg-[#087568] group-hover:text-white">

                      <benefit.icon
                        size={23}
                        strokeWidth={1.8}
                        className="transition-transform duration-300 motion-safe:group-hover:scale-110"
                      />

                    </div>

                    {/* Benefit Content */}

                    <div className="min-w-0">

                      <h3 className="text-base font-bold leading-6 text-[#10343A] transition-colors duration-300 group-hover:text-[#087568] md:text-lg">

                        {benefit.title}

                      </h3>

                      <p className="mt-2 text-sm leading-6 text-gray-600">

                        {benefit.description}

                      </p>

                    </div>

                  </div>

                ))}

              </div>

              {/* =====================================
                       SUBMISSION CHECKLIST
              ===================================== */}

              <div className="rounded-2xl border border-[#CDE8E0] bg-[#EAF6F2] p-5 sm:p-6">

                {/* Checklist Heading */}

                <div className="mb-5 flex items-center gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#087568]">

                    <FileText
                      size={21}
                      strokeWidth={1.8}
                    />

                  </div>

                  <h3 className="text-lg font-bold text-[#10343A]">

                    Before You Submit

                  </h3>

                </div>

                {/* Checklist Items */}

                <ul className="space-y-3.5">

                  {submissionChecklist.map((item) => (

                    <li
                      key={item}
                      className="flex items-start gap-3"
                    >

                      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#087568]">

                        <Check
                          size={12}
                          strokeWidth={3}
                          className="text-white"
                        />

                      </div>

                      <span className="text-sm font-medium leading-5 text-[#34554F]">

                        {item}

                      </span>

                    </li>

                  ))}

                </ul>

              </div>

              {/* =====================================
                       CONTACT SUPPORT
              ===================================== */}

              <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#DCEAE6] bg-white text-[#087568]">

                  <Mail size={20} />

                </div>

                <div>

                  <h3 className="text-base font-bold text-[#10343A]">

                    Need Assistance?

                  </h3>

                  <p className="mt-1 text-sm leading-6 text-gray-500">

                    Have questions about your submission?

                  </p>

                  <Link
                    href="/contact-us"
                    className="group mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#087568] transition-colors hover:text-[#10343A]"
                  >

                    Contact our team

                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />

                  </Link>

                </div>

              </div>

            </aside>

            {/* =====================================
                    RIGHT SIDE SUBMISSION FORM
            ===================================== */}

            <div
              id="submission-form"
              className="order-1 min-w-0 scroll-mt-28 lg:order-2"
            >

              <div className="overflow-hidden rounded-2xl border border-[#DCE8E5] bg-white shadow-[0_8px_35px_rgba(16,52,58,0.07)]">

                {/* Top Accent Line */}

                <div className="h-1 w-full bg-gradient-to-r from-[#087568] via-[#20B69A] to-[#86E8CC]" />

                {/* Existing Journal Submission Form */}

                <div
                  className="
                    min-w-0

                    [&_form]:w-full

                    [&_form>div:first-child]:border-b
                    [&_form>div:first-child]:border-[#E2EEEA]
                    [&_form>div:first-child]:bg-white
                    [&_form>div:first-child]:px-5
                    [&_form>div:first-child]:py-7
                    [&_form>div:first-child]:text-left

                    [&_form>div:nth-child(2)]:px-5
                    [&_form>div:nth-child(2)]:py-7

                    [&_form>div:last-child]:border-t
                    [&_form>div:last-child]:border-[#E2EEEA]
                    [&_form>div:last-child]:bg-[#F8FBFA]
                    [&_form>div:last-child]:px-5
                    [&_form>div:last-child]:py-6

                    sm:[&_form>div:first-child]:px-8
                    sm:[&_form>div:nth-child(2)]:px-8
                    sm:[&_form>div:last-child]:px-8

                    [&_label]:text-sm
                    [&_label]:font-semibold
                    [&_label]:text-[#10343A]

                    [&_input]:min-h-12
                    [&_input]:rounded-lg
                    [&_input]:border-[#DCE6E3]
                    [&_input]:bg-white
                    [&_input]:shadow-none
                    [&_input]:transition-all
                    [&_input]:duration-300

                    [&_input:focus]:border-[#087568]
                    [&_input:focus]:ring-2
                    [&_input:focus]:ring-[#087568]/10

                    [&_textarea]:min-h-[135px]
                    [&_textarea]:rounded-lg
                    [&_textarea]:border-[#DCE6E3]
                    [&_textarea]:bg-white
                    [&_textarea]:shadow-none

                    [&_textarea:focus]:border-[#087568]
                    [&_textarea:focus]:ring-2
                    [&_textarea:focus]:ring-[#087568]/10

                    [&_button[role=combobox]]:min-h-12
                    [&_button[role=combobox]]:rounded-lg
                    [&_button[role=combobox]]:border-[#DCE6E3]
                    [&_button[role=combobox]]:bg-white
                    [&_button[role=combobox]]:shadow-none

                    [&_input[type=file]]:h-auto
                    [&_input[type=file]]:cursor-pointer
                    [&_input[type=file]]:bg-[#F7FBFA]
                    [&_input[type=file]]:py-3

                    [&_button[type=submit]]:min-h-12
                    [&_button[type=submit]]:rounded-lg
                    [&_button[type=submit]]:bg-[#087568]
                    [&_button[type=submit]]:font-semibold
                    [&_button[type=submit]]:text-white
                    [&_button[type=submit]]:transition-all
                    [&_button[type=submit]]:duration-300

                    [&_button[type=submit]:hover]:bg-[#10343A]
                    [&_button[type=submit]:hover]:shadow-md
                  "
                >

                  <JournalSubmissionForm />

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}