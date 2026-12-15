import { useEffect, useState, useRef } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { getInternships } from "@/services/internshipService";
import ContactForm from "@/components/forms/contact-form";
import { useToast } from "@/hooks/use-toast";

import Image from "@/compat/image";
import Link from "@/compat/link";

import {
  Download,
  ArrowRight,
  ArrowDown,
  GraduationCap,
  Users,
  TrendingUp,
  Briefcase,
  CalendarDays,
} from "lucide-react";

const benefits = [
  {
    icon: GraduationCap,
    title: "Practical Learning",
    description: "Develop skills through practical experience.",
  },
  {
    icon: Users,
    title: "Expert Guidance",
    description: "Learn from experienced professionals.",
  },
  {
    icon: TrendingUp,
    title: "Professional Growth",
    description: "Build confidence and strengthen your career.",
  },
];

export default function InternshipPage() {
  const [internships, setInternships] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const { toast } = useToast();
  const pageRef = useRef(null);

  // FETCH INTERNSHIPS FROM BACKEND

  useEffect(() => {
    let active = true;

    const fetchInternships = async () => {
      try {
        const data = await getInternships();

        if (active) {
          setInternships(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        console.error("Failed to fetch internships", error);

        if (active) {
          toast({
            title: "Error",
            description:
              "Could not load internship opportunities. Please try again later.",
            variant: "destructive",
          });
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    fetchInternships();

    return () => {
      active = false;
    };
  }, [toast]);

  // SMOOTH SCROLL REVEAL ANIMATION

  useEffect(() => {
    const page = pageRef.current;

    if (!page || !("IntersectionObserver" in window)) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const elements = page.querySelectorAll(
      "[data-internship-reveal]:not(.internship-visible)",
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("internship-visible");

            observer.unobserve(entry.target);
          }
        });
      },

      {
        threshold: 0.1,
      },
    );

    elements.forEach((element) => {
      element.classList.add("internship-pending");

      observer.observe(element);
    });

    return () => {
      observer.disconnect();

      elements.forEach((element) => {
        element.classList.remove("internship-pending");
      });
    };
  }, [isLoading, internships]);

  // DOWNLOAD BROCHURE

  const handleDownloadBrochure = (brochureUrl, internshipName) => {
    if (!brochureUrl) return;

    const link = document.createElement("a");

    link.href = brochureUrl;

    const mimeType = brochureUrl.match(/^data:([^;,]+)/);

    const extensions = {
      "application/pdf": "pdf",
      "application/msword": "doc",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        "docx",
    };

    let fileExtension = mimeType
      ? extensions[mimeType[1]] || "file"
      : brochureUrl.match(/\.(pdf|docx|doc)(?:[?#]|$)/i)?.[1] || "file";

    link.download = `Brochure-${internshipName.replace(/\s/g, "_")}.${fileExtension}`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
  };

  return (
    <div ref={pageRef} className="overflow-hidden bg-background">
      {/* =================================
                HERO SECTION
      ================================= */}

      <section
        data-hero
        className="relative flex min-h-[340px] w-full items-center justify-center overflow-hidden bg-[#10343A] py-16 text-center text-white md:min-h-[420px] md:py-24"
      >
        {/* Background Image */}

        <div className="internship-hero-image absolute inset-0">
          <Image
            src="/images/internship-hero.jpg"
            alt="Internship and professional learning"
            fill
            className="object-cover object-center"
          />
        </div>

        {/* Overlay */}

        <div className="absolute inset-0 bg-[#092F35]/75" />

        {/* Hero Content */}

        <div className="internship-hero-content container relative z-10 mx-auto px-5 md:px-6">
          <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#5EEAD4] md:text-sm">
            <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />
            Learn · Grow · Succeed
            <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />
          </span>

          <h1 className="mt-5 text-3xl font-bold sm:text-4xl md:text-5xl lg:text-5xl">
            Internship Opportunities
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/90 md:text-lg">
            Gain hands-on experience in the world of academic publishing and
            research.
          </p>

          <button
            type="button"
            onClick={() =>
              document.getElementById("available-internships")?.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "auto"
                  : "smooth",
              })
            }
            className="group mt-7 inline-flex items-center gap-2 rounded-lg bg-[#5EEAD4] px-6 py-3 text-sm font-semibold text-[#10343A] transition-all duration-300 hover:-translate-y-1 hover:bg-[#99F6E4] hover:shadow-lg"
          >
            Explore Internships
            <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
          </button>
        </div>
      </section>

      {/* =================================
                BENEFITS SECTION
      ================================= */}

      <section className="border-b border-[#DCEAE7] bg-[#F0F8F6] py-10 md:py-12">
        <div className="container mx-auto px-5 md:px-6">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                data-internship-reveal
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                <div className="group flex flex-col items-center gap-4 text-center lg:flex-row lg:text-left">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#CFE6E1] bg-white text-[#0F766E] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0F766E] group-hover:text-white">
                    <benefit.icon className="h-7 w-7" />
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#10343A]">
                      {benefit.title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AVAILABLE INTERNSHIPS SECTION */}

      <section
        id="available-internships"
        className="scroll-mt-32 bg-[#F2F8F7] py-8 md:py-12"
      >
        <div className="container mx-auto px-4 md:px-14">
          {/* SECTION HEADING */}

          <div data-internship-reveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#0F766E]">
              Explore Opportunities
            </span>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#10343A] md:text-4xl">
              Available Internships
            </h2>

            <p className="mt-3 text-sm text-muted-foreground md:text-base">
              Explore opportunities to develop your professional skills.
            </p>

            <div className="mx-auto mt-4 h-[3px] w-10 rounded-full bg-[#0F766E]" />
          </div>

          {/* LOADING STATE */}

          {isLoading ? (
            <div
              role="status"
              aria-label="Loading internships"
              className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="overflow-hidden rounded-2xl border border-[#D5E5E2] bg-white motion-safe:animate-pulse"
                >
                  <div className="h-[180px] bg-muted" />

                  <div className="space-y-4 p-5">
                    <div className="h-10 w-10 rounded-xl bg-muted" />

                    <div className="h-5 w-3/4 rounded bg-muted" />

                    <div className="h-4 w-full rounded bg-muted" />

                    <div className="h-4 w-5/6 rounded bg-muted" />

                    <div className="h-9 rounded-md bg-muted" />
                  </div>
                </div>
              ))}
            </div>
          ) : internships.length > 0 ? (
            /* INTERNSHIP CARDS - THREE COLUMNS */

            <div className="mt-8 grid auto-rows-fr grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {internships.map((internship, index) => (
                <div
                  key={internship.id}
                  data-internship-reveal
                  className="min-w-0 h-full"
                  style={{
                    transitionDelay: `${(index % 3) * 100}ms`,
                  }}
                >
                  <Card className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#D5E5E2] bg-white shadow-sm transition-all duration-500 ease-out motion-safe:hover:-translate-y-2 hover:border-[#0F766E]/40 hover:shadow-xl">
                    {/* INTERNSHIP IMAGE */}

                    <div className="relative h-[180px] w-full shrink-0 overflow-hidden bg-[#E5F4F1] lg:h-[190px]">
                      <img
                        src={
                          internship.imageSrc || "/images/internship-hero.jpg"
                        }
                        alt={internship.name}
                        loading="lazy"
                        onError={(event) => {
                          const fallback = "/images/internship-hero.jpg";

                          if (!event.currentTarget.src.endsWith(fallback)) {
                            event.currentTarget.src = fallback;
                          }
                        }}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                      />

                      {/* Image Hover Overlay */}

                      <div className="pointer-events-none absolute inset-0 bg-[#10343A]/0 transition-colors duration-500 group-hover:bg-[#10343A]/10" />
                    </div>

                    {/* CARD CONTENT */}

                    <div className="relative flex flex-1 flex-col px-5 pb-5 pt-10">
                      {/* OVERLAPPING ICON */}

                      <div className="absolute -top-7 left-5 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-white bg-[#D1F2E8] text-[#0F766E] transition-all duration-300 group-hover:bg-[#0F766E] group-hover:text-white">
                        <Briefcase className="h-6 w-6" />
                      </div>

                      {/* INTERNSHIP TITLE */}

                      <h3 className="text-lg font-bold leading-6 text-[#10343A] transition-colors duration-300 group-hover:text-[#0F766E] md:text-xl">
                        {internship.name}
                      </h3>

                      {/* DESCRIPTION */}

                      <p className="mt-3 line-clamp-3 min-h-[66px] text-sm leading-[22px] text-muted-foreground">
                        {internship.description}
                      </p>

                      {/* CARD ACTIONS */}

                      <div className="mt-auto pt-5">
                        {/* REGISTER NOW */}

                        <div className="border-t border-[#E5EEEC] pt-4">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button className="h-10 w-full rounded-lg !bg-[#0F766E] !text-white text-sm font-semibold transition-all duration-300 ease-in-out hover:!bg-[#115E59] hover:shadow-md active:scale-[0.98]">
                                Register Now
                              </Button>
                            </DialogTrigger>

                            {/* REGISTRATION FORM */}

                            <DialogContent className="flex max-h-[90vh] flex-col overflow-hidden rounded-xl sm:max-w-2xl">
                              <DialogHeader>
                                <DialogTitle className="text-xl font-bold text-[#10343A]">
                                  Apply for: {internship.name}
                                </DialogTitle>

                                <DialogDescription>
                                  Please fill out your details below to apply.
                                  We will get back to you shortly.
                                </DialogDescription>
                              </DialogHeader>

                              <div className="min-h-0 flex-1 overflow-y-auto pr-2">
                                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                                  {internship.description}
                                </p>

                                <ContactForm
                                  inquiryType="Internship Application"
                                  details={internship.name}
                                />
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>

                        {/* DOWNLOAD BROCHURE */}

                        <Button
                          variant="outline"
                          disabled={!internship.brochureUrl}
                          onClick={() =>
                            handleDownloadBrochure(
                              internship.brochureUrl,
                              internship.name,
                            )
                          }
                          className="group/download mt-4 h-10 w-full rounded-lg border-[#0F766E]/30 text-sm font-medium text-[#0F766E] transition-all duration-300 hover:border-[#0F766E] hover:bg-[#0F766E] hover:text-white disabled:opacity-50"
                        >
                          <Download className="mr-2 h-4 w-4 transition-transform duration-300 group-hover/download:translate-y-0.5" />
                          Download Brochure
                        </Button>
                      </div>
                    </div>

                    {/* ANIMATED BOTTOM BORDER */}

                    <div className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-0 bg-[#0D9488] transition-all duration-500 group-hover:w-full" />
                  </Card>
                </div>
              ))}
            </div>
          ) : (
            /* EMPTY STATE */

            <div className="mt-6 flex max-w-2xl flex-col items-center gap-4 rounded-xl border border-dashed border-[#B9DAD3] bg-white p-5 text-center transition-all duration-300 hover:border-[#0D9488] hover:shadow-md sm:flex-row sm:text-left">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D1F2E8] text-[#0F766E]">
                <Briefcase className="h-6 w-6" />
              </div>

              <div className="flex-1">
                <h3 className="text-sm font-semibold text-[#10343A]">
                  No Internships Available
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  Please check back later for new opportunities.
                </p>
              </div>

              <Link
                href="/contact-us"
                className="group/btn inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#115E59] hover:shadow-md"
              >
                Contact Us
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* =================================
                CTA SECTION
      ================================= */}

      <section className="relative overflow-hidden bg-[#10343A] py-14 text-center text-white md:py-16">
        {/* Background Image */}

        <Image
          src="/images/internship-cta.jpg"
          alt=""
          fill
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-[#10343A]/90" />

        {/* Decorative Circles */}

        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full border border-white/10" />

        <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full border border-white/10" />

        {/* CTA Content */}

        <div
          data-internship-reveal
          className="container relative z-10 mx-auto px-5 md:px-6"
        >
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Start Your Professional Journey
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            Take the next step towards your academic and professional goals with
            Cybrix.
          </p>

          <Link
            href="/contact-us"
            className="group mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-[#5EEAD4] px-7 py-3 text-sm font-semibold text-[#10343A] transition-all duration-300 hover:-translate-y-1 hover:bg-[#99F6E4] hover:shadow-lg"
          >
            Contact Us
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
