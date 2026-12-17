import { useEffect, useState } from "react";
import {
  Calendar,
  ArrowRight,
  Search,
  Play,
  Video,
  History,
  X,
} from "lucide-react";

import { getWebinars } from "@/services/webinarService";
import { useToast } from "@/hooks/use-toast";
import { getCurrentDateInIndia } from "@/lib/utils";
import Image from "@/compat/image";
import Link from "@/compat/link";

export default function PastWebinarsPage() {
  const [pastWebinars, setPastWebinars] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);
  const [hasError, setHasError] = useState(false);
  const [retry, setRetry] = useState(0);

  const { toast } = useToast();

  // Fetch Past Webinars

  useEffect(() => {
    let active = true;

    const fetchAndFilterWebinars = async () => {
      setIsLoading(true);
      setHasError(false);

      try {
        const currentDate = getCurrentDateInIndia();
        const allWebinars = await getWebinars();

        const past = allWebinars
          .filter(
            (webinar) =>
              webinar.dateObject &&
              new Date(webinar.dateObject).getTime() <
                currentDate.getTime()
          )
          .sort(
            (a, b) =>
              new Date(b.dateObject).getTime() -
              new Date(a.dateObject).getTime()
          );

        if (active) {
          setPastWebinars(past);
        }
      } catch (error) {
        if (active) {
          setHasError(true);

          toast({
            title: "Error",
            description: "Could not fetch past webinars.",
            variant: "destructive",
          });
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    fetchAndFilterWebinars();

    return () => {
      active = false;
    };
  }, [toast, retry]);

  // Search Webinars

  const filteredWebinars = pastWebinars.filter((webinar) =>
    [webinar.title, webinar.description].some((value) =>
      String(value || "")
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase())
    )
  );

  const visibleWebinars = filteredWebinars.slice(0, visibleCount);

  const handleSearch = (value) => {
    setSearchTerm(value);
    setVisibleCount(6);
  };

  return (
    <div className="overflow-hidden bg-white">

      {/* ====================================
                  HERO SECTION
      ==================================== */}

      <section className="relative flex min-h-[340px] w-full items-center justify-center overflow-hidden bg-[#10343A] px-5 py-16 text-center md:min-h-[400px] md:py-20">

        {/* Background Image */}

        <Image
          src="/photo-1516321497487-e288fb19713f.jpg"
          alt="Online academic webinar and digital learning"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-[#092F35]/60" />

        {/* Hero Content */}

        <div className="relative z-10 mx-auto max-w-4xl">

          <h1 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
            Past{" "}
            <span className="text-[#86E8CC]">
              Webinars
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/95 md:text-[17px]">
            Revisit expert discussions, research insights and
            knowledge-sharing sessions from our previous webinars.
          </p>

        </div>

      </section>

      {/* ====================================
                WEBINAR ARCHIVE
      ==================================== */}

      <section className="w-full bg-white py-12 md:py-16">

        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          {/* Section Heading and Search */}

          <div className="mb-9 flex flex-col gap-6 border-b border-gray-200 pb-7 lg:flex-row lg:items-center lg:justify-between">

            <div>

              <div className="mb-3 flex items-center gap-2">

                <span className="h-[2px] w-8 bg-[#087568]" />

                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#087568]">
                  Knowledge Hub
                </span>

              </div>

              <h2 className="text-2xl font-bold tracking-tight text-[#10343A] sm:text-3xl">
                Webinar{" "}
                <span className="text-[#087568]">
                  Archive
                </span>
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500 md:text-base">
                Explore our collection of previous academic webinars.
              </p>

            </div>

            {/* Search Bar */}

            <div className="relative w-full lg:max-w-sm">

              <Search
                size={19}
                aria-hidden="true"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087568]"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search webinars..."
                aria-label="Search webinars"
                className="h-12 w-full rounded-xl border border-gray-200 bg-[#F8FBFA] pl-12 pr-12 text-base text-[#10343A] outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#087568] focus:bg-white focus:ring-4 focus:ring-[#087568]/10"
              />

              {searchTerm && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => handleSearch("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-[#087568]"
                >
                  <X size={18} />
                </button>
              )}

            </div>

          </div>

          {/* ====================================
                   LOADING SKELETON
          ==================================== */}

          {isLoading ? (

            <div
              role="status"
              className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
            >

              <span className="sr-only">
                Loading webinars
              </span>

              {[...Array(6)].map((_, index) => (

                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-gray-100 bg-white motion-safe:animate-pulse"
                >

                  <div className="aspect-video bg-gray-200" />

                  <div className="space-y-4 p-6">

                    <div className="h-4 w-1/3 rounded bg-gray-200" />

                    <div className="h-6 w-full rounded bg-gray-200" />

                    <div className="h-4 w-full rounded bg-gray-100" />

                    <div className="h-4 w-3/4 rounded bg-gray-100" />

                    <div className="h-10 w-36 rounded-lg bg-gray-200" />

                  </div>

                </div>

              ))}

            </div>

          ) : hasError ? (

            /* Error State */

            <div className="rounded-2xl bg-[#F3F9F7] px-6 py-16 text-center">

              <h3 className="text-xl font-bold text-[#10343A]">
                Unable to load webinars
              </h3>

              <p className="mt-3 text-gray-500">
                Please try loading the webinar archive again.
              </p>

              <button
                type="button"
                onClick={() => setRetry((prev) => prev + 1)}
                className="mt-6 rounded-lg bg-[#087568] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#10343A]"
              >
                Try Again
              </button>

            </div>

          ) : filteredWebinars.length > 0 ? (

            <>

              {/* Webinar Count */}

              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                <div className="flex items-center gap-2">

                  <History
                    size={18}
                    className="text-[#087568]"
                  />

                  <p
                    role="status"
                    className="text-sm font-medium text-gray-600"
                  >
                    Showing{" "}
                    <span className="font-semibold text-[#087568]">
                      {visibleWebinars.length}
                    </span>
                    {" "}of{" "}
                    <span className="font-semibold text-[#087568]">
                      {filteredWebinars.length}
                    </span>
                    {" "}webinars
                  </p>

                </div>

                <span className="text-sm text-gray-500">
                  Latest first
                </span>

              </div>

              {/* ====================================
                       WEBINAR CARDS
              ==================================== */}

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">

                {visibleWebinars.map((webinar) => {

                  const recordingUrl = [
                    webinar.recordingUrl,
                    webinar.recordingLink,
                    webinar.videoUrl,
                  ].find(
                    (url) =>
                      typeof url === "string" &&
                      /^https?:\/\//i.test(url)
                  );

                  return (

                    <article
                      key={webinar.id || webinar._id}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E0EBE8] bg-white shadow-sm transition-all duration-300 hover:border-[#087568]/40 hover:shadow-xl hover:shadow-[#087568]/10 motion-safe:hover:-translate-y-1.5"
                    >

                      {/* Webinar Image */}

                      <div className="relative aspect-video w-full overflow-hidden bg-[#EAF5F2]">

                        <Image
                          src={
                            webinar.imageSrc ||
                            "/photo-1516321497487-e288fb19713f.jpg"
                          }
                          alt={webinar.title}
                          fill
                          className="object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                        />

                        {/* Image Overlay */}

                        <div className="absolute inset-0 bg-gradient-to-t from-[#10343A]/40 via-transparent to-transparent" />

                        {/* Webinar Badge */}

                        <div className="absolute left-4 top-4">

                          <span className="inline-flex items-center gap-2 rounded-md bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#087568] shadow-sm backdrop-blur-sm">

                            <Video size={15} />

                            Webinar

                          </span>

                        </div>

                        {/* Recording Play Button */}

                        {recordingUrl && (

                          <a
                            href={recordingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Watch ${webinar.title}`}
                            className="absolute inset-0 flex items-center justify-center bg-[#10343A]/10 transition-colors duration-300 hover:bg-[#10343A]/25"
                          >

                            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/60 bg-white/95 text-[#087568] shadow-lg transition-all duration-300 group-hover:bg-[#087568] group-hover:text-white motion-safe:group-hover:scale-110">

                              <Play
                                size={23}
                                fill="currentColor"
                                className="ml-1"
                              />

                            </span>

                          </a>

                        )}

                      </div>

                      {/* Webinar Content */}

                      <div className="flex flex-1 flex-col p-5 sm:p-6">

                        {/* Date */}

                        <div className="mb-3 flex items-center gap-2">

                          <Calendar
                            size={16}
                            className="shrink-0 text-[#087568]"
                          />

                          <span className="text-sm font-medium text-[#087568]">
                            {webinar.date}
                          </span>

                        </div>

                        {/* Title */}

                        <h3 className="mb-3 text-lg font-bold leading-snug text-[#10343A] transition-colors duration-300 group-hover:text-[#087568]">

                          {webinar.title}

                        </h3>

                        {/* Description */}

                        <p className="mb-6 line-clamp-3 text-sm leading-6 text-gray-600">

                          {webinar.description}

                        </p>

                        {/* Card Footer */}

                        <div className="mt-auto border-t border-gray-100 pt-5">

                          {recordingUrl ? (

                            <a
                              href={recordingUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/watch inline-flex items-center justify-center gap-2 rounded-lg bg-[#087568] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#10343A] hover:shadow-md"
                            >

                              <Play size={16} />

                              Watch Recording

                              <ArrowRight
                                size={16}
                                className="transition-transform duration-300 group-hover/watch:translate-x-1"
                              />

                            </a>

                          ) : (

                            <div className="inline-flex items-center gap-2 rounded-lg bg-[#F1F6F5] px-4 py-2.5 text-sm font-medium text-gray-500">

                              <History size={16} />

                              Recording unavailable

                            </div>

                          )}

                        </div>

                      </div>

                    </article>

                  );

                })}

              </div>

              {/* Load More Button */}

              {visibleCount < filteredWebinars.length && (

                <div className="mt-12 text-center">

                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((prev) => prev + 6)
                    }
                    className="group inline-flex items-center justify-center gap-3 rounded-lg border border-[#087568] bg-white px-7 py-3 text-sm font-semibold text-[#087568] transition-all duration-300 hover:bg-[#087568] hover:text-white"
                  >

                    Load More Webinars

                    <ArrowRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />

                  </button>

                </div>

              )}

            </>

          ) : (

            /* ====================================
                       EMPTY STATE
            ==================================== */

            <div className="rounded-2xl border border-[#DCEDE8] bg-[#F5FAF9] px-6 py-14 text-center md:py-20">

              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#DDF5EE]">

                {searchTerm.trim() ? (
                  <Search
                    size={34}
                    className="text-[#087568]"
                  />
                ) : (
                  <Video
                    size={34}
                    className="text-[#087568]"
                  />
                )}

              </div>

              <h3 className="text-xl font-bold text-[#10343A] sm:text-2xl">

                {searchTerm.trim()
                  ? "No matching webinars found"
                  : "No past webinars yet"}

              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500 md:text-base">

                {searchTerm.trim()
                  ? "Try searching with a different keyword or clear your search."
                  : "Our webinar archive will be updated as sessions are completed. Meanwhile, explore our upcoming webinars."}

              </p>

              {searchTerm.trim() ? (

                <button
                  type="button"
                  onClick={() => handleSearch("")}
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#087568] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#10343A]"
                >

                  Clear Search

                  <X size={16} />

                </button>

              ) : (

                <Link
                  href="/conference/upcoming-webinars"
                  className="group mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-[#087568] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#10343A]"
                >

                  Upcoming Webinars

                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />

                </Link>

              )}

            </div>

          )}

        </div>

      </section>

    </div>
  );
}