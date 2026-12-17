import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Calendar,
  Download,
  Video,
} from "lucide-react";

import { getWebinars } from "@/services/webinarService";
import { getCurrentDateInIndia } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

import Image from "@/compat/image";
import Link from "@/compat/link";
import ContactForm from "@/components/forms/contact-form";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const hero = "/photo-1519389950473-47ba0277781c.jpg";

const primary =
  "inline-flex w-fit items-center justify-center gap-2 rounded-lg bg-[#087568] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#10343A]";

// Brochure Download

function brochureProps(webinar) {
  const url =
    typeof webinar.brochureUrl === "string" &&
    webinar.brochureUrl.trim();

  if (!url) return null;

  const types = {
    "application/pdf": "pdf",
    "application/msword": "doc",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
      "docx",
  };

  const mime = url.match(/^data:([^;,]+)/i)?.[1]?.toLowerCase();

  if (mime && !Object.hasOwn(types, mime)) return null;

  try {
    if (
      !mime &&
      !/^https?:$/.test(new URL(url, document.baseURI).protocol)
    ) {
      return null;
    }
  } catch {
    return null;
  }

  const ext =
    types[mime] ||
    url.split(/[?#]/)[0].match(/\.(pdf|docx?)$/i)?.[1];

  const name = (webinar.title || "Webinar").replace(/\s+/g, "_");

  return {
    href: url,
    download: ext ? `Brochure-${name}.${ext}` : true,
  };
}

export default function UpcomingWebinarsPage() {
  const [webinars, setWebinars] = useState([]);
  const [status, setStatus] = useState("loading");
  const [retry, setRetry] = useState(0);

  const { toast } = useToast();

  // Fetch Upcoming Webinars

  useEffect(() => {
    let active = true;

    async function load() {
      setStatus("loading");

      try {
        const data = await getWebinars();
        const today = getCurrentDateInIndia().getTime();

        const upcoming = data
          .filter(
            (w) =>
              w?.dateObject &&
              new Date(w.dateObject).getTime() >= today
          )
          .sort(
            (a, b) =>
              new Date(a.dateObject) - new Date(b.dateObject)
          );

        if (active) {
          setWebinars(upcoming);
          setStatus("ready");
        }
      } catch {
        if (!active) return;

        setStatus("error");

        toast({
          title: "Error",
          description: "Could not fetch upcoming webinars.",
          variant: "destructive",
        });
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [retry, toast]);

  return (
    <div className="bg-white text-[#10343A]">

      {/* ====================================
                   HERO SECTION
      ==================================== */}

      <header className="relative grid min-h-[340px] place-items-center overflow-hidden bg-[#10343A] px-5 py-16 text-center md:min-h-[400px]">

        {/* Background Image */}

        <Image
          src={hero}
          alt=""
          fill
          priority
          className="object-cover"
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-[#092F35]/60" />

        {/* Hero Content */}

        <div className="relative max-w-2xl text-white">

          <h1 className="text-2xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Upcoming{" "}
            <span className="text-[#86E8CC]">
              Webinars
            </span>
          </h1>

          <p className="mt-5 leading-7 md:text-lg">
            Join expert-led sessions, explore emerging research
            and connect with the academic community.
          </p>

        </div>

      </header>

      {/* ====================================
              WEBINAR SCHEDULE SECTION
      ==================================== */}

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">

        {/* Section Heading */}

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-6">

          <div>

            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#087568]">
              Webinar schedule
            </p>

            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Upcoming sessions
            </h2>

          </div>

          {/* Past Webinars Link */}

          <Link
            href="/conference/past-webinars"
            className="inline-flex items-center gap-2 font-semibold text-[#087568] hover:underline"
          >
            View past webinars

            <ArrowRight size={17} />

          </Link>

        </div>

        {/* ====================================
                   LOADING STATE
        ==================================== */}

        {status === "loading" && (

          <div
            role="status"
            className="space-y-6"
          >

            <span className="sr-only">
              Loading webinars
            </span>

            {[1, 2, 3].map((n) => (

              <div
                key={n}
                className="h-56 rounded-2xl bg-slate-100 motion-safe:animate-pulse"
              />

            ))}

          </div>

        )}

        {/* ====================================
                    ERROR STATE
        ==================================== */}

        {status === "error" && (

          <div
            role="alert"
            className="rounded-2xl bg-[#F3F9F7] px-5 py-14 text-center"
          >

            <p className="mb-5 text-lg font-semibold">
              Unable to load webinars.
            </p>

            <button
              type="button"
              className={primary}
              onClick={() => setRetry((n) => n + 1)}
            >
              Try again
            </button>

          </div>

        )}

        {/* ====================================
                    EMPTY STATE
        ==================================== */}

        {status === "ready" && webinars.length === 0 && (

          <div className="rounded-2xl bg-[#F3F9F7] px-5 py-16 text-center">

            <Calendar
              className="mx-auto mb-4 text-[#087568]"
              size={36}
            />

            <h3 className="text-xl font-bold">
              No upcoming webinars yet
            </h3>

            <p className="my-5 text-gray-600">
              Check back soon for new sessions and registration
              details.
            </p>

            <Link
              href="/conference/past-webinars"
              className={primary}
            >
              Explore past webinars

              <ArrowRight size={17} />

            </Link>

          </div>

        )}

        {/* ====================================
                    WEBINAR CARDS
        ==================================== */}

        {status === "ready" && webinars.length > 0 && (

          <div className="space-y-6">

            {/* Webinar Count */}

            <p className="text-sm text-gray-600">

              {webinars.length} upcoming{" "}

              {webinars.length === 1
                ? "webinar"
                : "webinars"}

              {" "}· Earliest first

            </p>

            {webinars.map((webinar) => {

              const brochure = brochureProps(webinar);

              return (

                <article
                  key={webinar.id ?? webinar._id}
                  className="group grid overflow-hidden rounded-2xl border border-[#DDEAE7] transition-shadow hover:shadow-lg md:grid-cols-[36%_1fr]"
                >

                  {/* LEFT SIDE IMAGE */}

                  <div className="relative aspect-video overflow-hidden bg-teal-50 md:aspect-auto md:min-h-[270px]">

                    <Image
                      src={webinar.imageSrc || hero}
                      alt=""
                      fill
                      className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                    />

                    {/* Online Webinar Badge */}

                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-lg bg-white/95 px-3 py-2 text-xs font-semibold text-[#087568]">

                      <Video size={16} />

                      Online webinar

                    </span>

                  </div>

                  {/* RIGHT SIDE CONTENT */}

                  <div className="min-w-0 self-center p-5 sm:p-8">

                    {/* Webinar Date */}

                    <p className="inline-flex items-center gap-2 rounded-md bg-[#E8F7F2] px-3 py-2 text-sm font-semibold text-[#087568]">

                      <Calendar size={16} />

                      {webinar.date}

                    </p>

                    {/* Webinar Title */}

                    <h3 className="mt-4 break-words text-xl font-bold lg:text-2xl">

                      {webinar.title}

                    </h3>

                    {/* Webinar Description */}

                    <p className="mt-3 line-clamp-4 leading-7 text-gray-600">

                      {webinar.description}

                    </p>

                    {/* Action Buttons */}

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t pt-5">

                      {/* Registration Button */}

                      <Dialog>

                        <DialogTrigger asChild>

                          <button
                            type="button"
                            className={primary}
                          >

                            Register Now

                            <ArrowRight size={17} />

                          </button>

                        </DialogTrigger>

                        {/* Registration Popup */}

                        <DialogContent className="max-h-[90dvh] w-[92vw] overflow-y-auto rounded-xl bg-white sm:max-w-2xl">

                          <DialogHeader className="pr-5 text-left">

                            <DialogTitle className="break-words text-xl text-[#10343A]">

                              Register for {webinar.title}

                            </DialogTitle>

                            <DialogDescription>

                              Enter your details to register
                              for this webinar.

                            </DialogDescription>

                          </DialogHeader>

                          {/* Existing Registration Form */}

                          <ContactForm
                            inquiryType="Webinar Registration"
                            details={webinar.title}
                          />

                        </DialogContent>

                      </Dialog>

                      {/* Download Brochure */}

                      <a
                        {...brochure}
                        aria-disabled={!brochure}
                        className="inline-flex w-fit items-center gap-2 rounded-lg border border-teal-700 px-4 py-3 text-sm font-semibold text-teal-800 hover:bg-teal-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
                      >

                        <Download size={16} />

                        Download Brochure

                      </a>

                    </div>

                  </div>

                </article>

              );

            })}

          </div>

        )}

      </section>

    </div>
  );
}