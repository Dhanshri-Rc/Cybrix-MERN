import React, { useEffect, useState } from "react";
import DOMPurify from "dompurify";

import {
  ShieldCheck,
  CalendarDays,
  ArrowRight,
  Mail,
  FileText,
  ArrowUp,
} from "lucide-react";

import { getPageContent } from "@/services/cmsService";
import Link from "@/compat/link";


export default function PrivacyPolicyPage() {

  const [content, setContent] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [retry, setRetry] = useState(0);

  // Fetch Privacy Policy Content

  useEffect(() => {
    let active = true;

    async function fetchContent() {
      setIsLoading(true);
      setHasError(false);

      try {
        const result = await getPageContent("privacy-policy");

        if (!active) return;

        if (result.success && typeof result.content === "string") {

          setContent(result.content);

          const updatedDate = result.updatedAt || result.lastUpdated;

          if (updatedDate) {
            const date = new Date(updatedDate);

            if (!Number.isNaN(date.getTime())) {
              setLastUpdated(
                date.toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  timeZone: "Asia/Kolkata",
                })
              );
            }
          }

        } else {
          setHasError(true);
        }

      } catch (error) {

        if (active) {
          console.error("Error loading privacy policy:", error);
          setHasError(true);
        }

      } finally {

        if (active) {
          setIsLoading(false);
        }

      }
    }

    fetchContent();

    return () => {
      active = false;
    };

  }, [retry]);

  // Scroll to Top

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <div className="bg-[#F7FAF9] text-[#10343A]">

   {/* =====================================
            PRIVACY POLICY HERO
===================================== */}

<section className="relative flex min-h-[260px] w-full items-center justify-center overflow-hidden bg-[#EAF6F2] px-5 py-12 text-center sm:min-h-[300px] md:min-h-[340px] lg:min-h-[380px]">

  {/* Background Image */}

  <img
    src="/privacy-policy.png"
    alt="Privacy and data protection"
    fetchPriority="high"
    className="absolute inset-0 h-full w-full object-cover object-center md:object-fill"
  />

  {/* Mobile Overlay */}

  <div className="absolute inset-0 bg-[#EAF6F2]/50 md:hidden" />

  {/* Hero Content */}

  <div className="relative z-10 mx-auto w-full max-w-xl">

    <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#10343A] sm:text-4xl lg:text-5xl">

      Privacy{" "}

      <span className="text-[#087568]">
        Policy
      </span>

    </h1>

    <p className="mx-auto mt-4 max-w-md text-[15px] leading-7 text-[#34554F] sm:text-base md:text-lg">

      Learn how Cybrix collects, uses and protects
      your personal information.

    </p>

    {/* Last Updated Date */}

    {lastUpdated && (

      <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#BDE4D9] bg-white/80 px-4 py-2 shadow-sm">

        <CalendarDays
          size={16}
          className="text-[#087568]"
        />

        <span className="text-xs font-medium text-[#34554F] sm:text-sm">

          Last updated: {lastUpdated}

        </span>

      </div>

    )}

  </div>

</section>

      {/* =====================================
                PRIVACY POLICY CONTENT
      ===================================== */}

      <section className="w-full py-10 md:py-14 lg:py-16">

        <div className="mx-auto max-w-5xl px-5 sm:px-8">

          {/* Main Document Container */}

          <article className="overflow-hidden rounded-2xl border border-[#DEEAE7] bg-white shadow-[0_6px_30px_rgba(16,52,58,0.05)]">

            {/* Document Header */}

            <div className="flex items-center gap-4 border-b border-[#E5EEEB] px-5 py-6 sm:px-8 md:px-12 md:py-8">

              {/* Document Icon */}

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E5F5F0]">

                <FileText
                  size={24}
                  strokeWidth={1.8}
                  className="text-[#087568]"
                />

              </div>

              <div>

                <h2 className="text-lg font-bold leading-snug tracking-tight text-[#10343A] sm:text-xl md:text-2xl">

                  Our Commitment to Your Privacy

                </h2>

              </div>

            </div>

            {/* Document Body */}

            <div className="px-5 py-7 sm:px-8 md:px-12 md:py-10">

              {/* =====================================
                        LOADING STATE
              ===================================== */}

              {isLoading && (

                <div
                  role="status"
                  className="space-y-8 motion-safe:animate-pulse"
                >

                  <span className="sr-only">
                    Loading privacy policy
                  </span>

                  {[1, 2, 3, 4].map((item) => (

                    <div
                      key={item}
                      className="space-y-4"
                    >

                      <div className="h-6 w-2/5 rounded-md bg-[#E8F2EF]" />

                      <div className="h-4 w-full rounded bg-gray-100" />

                      <div className="h-4 w-full rounded bg-gray-100" />

                      <div className="h-4 w-4/5 rounded bg-gray-100" />

                      <div className="h-4 w-3/5 rounded bg-gray-100" />

                    </div>

                  ))}

                </div>

              )}

              {/* =====================================
                          ERROR STATE
              ===================================== */}

              {!isLoading && hasError && (

                <div
                  role="alert"
                  className="rounded-xl bg-[#F4F9F7] px-5 py-14 text-center"
                >

                  <ShieldCheck
                    size={42}
                    className="mx-auto mb-5 text-[#087568]"
                  />

                  <h3 className="text-xl font-bold text-[#10343A]">

                    Unable to Load Privacy Policy

                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-500">

                    We couldn't load the privacy policy.
                    Please try again.

                  </p>

                  <button
                    type="button"
                    onClick={() => setRetry((prev) => prev + 1)}
                    className="mt-6 inline-flex w-fit items-center justify-center rounded-lg bg-[#087568] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#10343A] hover:shadow-md"
                  >

                    Try Again

                  </button>

                </div>

              )}

              {/* =====================================
                      DYNAMIC CMS CONTENT
              ===================================== */}

              {!isLoading && !hasError && (

                <div
                  className="
                    prose
                    prose-slate
                    max-w-none

                    text-[15px]
                    leading-7
                    text-gray-600

                    md:text-base
                    md:leading-8

                    [overflow-wrap:anywhere]

                    [&>*:first-child]:mt-0
                    [&>*:last-child]:mb-0

                    [&_h1]:mb-4
                    [&_h1]:mt-8
                    [&_h1]:text-2xl
                    [&_h1]:font-bold
                    [&_h1]:tracking-tight
                    [&_h1]:text-[#10343A]

                    [&_h2]:mb-4
                    [&_h2]:mt-9
                    [&_h2]:border-l-[3px]
                    [&_h2]:border-[#087568]
                    [&_h2]:pl-4
                    [&_h2]:text-xl
                    [&_h2]:font-bold
                    [&_h2]:leading-snug
                    [&_h2]:tracking-tight
                    [&_h2]:text-[#10343A]

                    md:[&_h2]:text-2xl

                    [&_h3]:mb-3
                    [&_h3]:mt-7
                    [&_h3]:text-lg
                    [&_h3]:font-semibold
                    [&_h3]:leading-snug
                    [&_h3]:text-[#087568]

                    [&_h4]:mb-3
                    [&_h4]:mt-5
                    [&_h4]:text-base
                    [&_h4]:font-semibold
                    [&_h4]:text-[#10343A]

                    [&_p]:mb-4
                    [&_p]:mt-0
                    [&_p]:text-left
                    [&_p]:leading-7
                    [&_p]:text-gray-600

                    [&_strong]:font-semibold
                    [&_strong]:text-[#10343A]

                    [&_ul]:my-4
                    [&_ul]:list-disc
                    [&_ul]:space-y-2
                    [&_ul]:pl-6

                    [&_ol]:my-4
                    [&_ol]:list-decimal
                    [&_ol]:space-y-2
                    [&_ol]:pl-6

                    [&_li]:my-1
                    [&_li]:pl-1
                    [&_li]:leading-7
                    [&_li]:text-gray-600

                    [&_li::marker]:text-[#087568]

                    [&_a]:font-medium
                    [&_a]:text-[#087568]
                    [&_a]:underline
                    [&_a]:underline-offset-4
                    [&_a]:transition-colors

                    [&_a:hover]:text-[#10343A]

                    [&_hr]:my-8
                    [&_hr]:border-[#E0ECE8]

                    [&_blockquote]:my-6
                    [&_blockquote]:rounded-r-lg
                    [&_blockquote]:border-l-4
                    [&_blockquote]:border-[#087568]
                    [&_blockquote]:bg-[#F0F8F5]
                    [&_blockquote]:px-5
                    [&_blockquote]:py-4
                    [&_blockquote]:not-italic

                    [&_table]:my-6
                    [&_table]:block
                    [&_table]:w-full
                    [&_table]:overflow-x-auto
                    [&_table]:border-collapse

                    [&_th]:border
                    [&_th]:border-[#DCEAE6]
                    [&_th]:bg-[#EAF6F2]
                    [&_th]:p-3
                    [&_th]:text-left
                    [&_th]:font-semibold
                    [&_th]:text-[#10343A]

                    [&_td]:border
                    [&_td]:border-[#DCEAE6]
                    [&_td]:p-3
                    [&_td]:text-sm
                    [&_td]:text-gray-600

                    [&_img]:h-auto
                    [&_img]:max-w-full
                    [&_img]:rounded-xl
                  "
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(content || ""),
                  }}
                />

              )}

            </div>

            {/* Document Footer */}

            {!isLoading && !hasError && (

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5EEEB] bg-[#FAFCFB] px-5 py-5 sm:px-8 md:px-12">

                <div className="flex items-center gap-2">

                  <ShieldCheck
                    size={18}
                    className="text-[#087568]"
                  />

                  <span className="text-sm font-medium text-gray-500">

                    Cybrix Privacy Policy

                  </span>

                </div>

                {/* Back to Top */}

                <button
                  type="button"
                  onClick={scrollToTop}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#087568] transition-colors duration-300 hover:text-[#10343A]"
                >

                  Back to top

                  <ArrowUp
                    size={16}
                    className="transition-transform duration-300 motion-safe:group-hover:-translate-y-1"
                  />

                </button>

              </div>

            )}

          </article>

          {/* =====================================
                   CONTACT SUPPORT SECTION
          ===================================== */}

          <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#D4EAE3] bg-[#EAF6F2] p-6 sm:p-8 md:flex-row md:items-center">

            <div className="flex items-start gap-4">

              {/* Contact Icon */}

              <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white text-[#087568] shadow-sm sm:flex">

                <Mail
                  size={25}
                  strokeWidth={1.8}
                />

              </div>

              {/* Contact Content */}

              <div>

                <h3 className="text-lg font-bold text-[#10343A] sm:text-xl">

                  Have questions about your privacy?

                </h3>

                <p className="mt-2 max-w-lg text-sm leading-6 text-gray-600">

                  If you have any questions or concerns regarding
                  this privacy policy or your personal information,
                  please contact our team.

                </p>

              </div>

            </div>

            {/* Contact Button */}

            <Link
              href="/contact-us"
              className="group inline-flex w-fit shrink-0 items-center justify-center gap-3 rounded-lg bg-[#087568] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#10343A] hover:shadow-md"
            >

              Contact Us

              <ArrowRight
                size={17}
                className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
              />

            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}