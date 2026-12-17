"use client";

import React, { useState } from "react";

import {
  Play,
  Search,
  VideoOff,
} from "lucide-react";

import Image from "@/compat/image";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

// Conference Video Data
// Format: Title, Event Name, Thumbnail, Video URL

const sessions = [
  [
    "Keynote Address",
    "Conference 2023",
    "/photo-1540575467063-178a50c2df87.jpg",
    "",
  ],
  [
    "Networking Session",
    "Symposium 2024",
    "/scientific-gallery.png",
    "",
  ],
  [
    "Poster Session",
    "Innovation Summit 2024",
    "/photo-1552664730-d307ca884978.jpg",
    "",
  ],
  [
    "Panel Discussion",
    "Tech Conference 2024",
    "/photo-1542744173-8e7e53415bb0.jpg",
    "",
  ],
  [
    "Award Ceremony",
    "Annual Gala 2023",
    "/photo-1523580494863-6f3031224c94.jpg",
    "",
  ],
  [
    "Workshop Activity",
    "Skills Workshop 2024",
    "/photo-1519389950473-47ba0277781c.jpg",
    "",
  ],
].map(([title, event, poster, videoUrl]) => ({
  title,
  event,
  poster,
  videoUrl,
}));

export default function ConferenceVideosPage() {

  const [query, setQuery] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [active, setActive] = useState(null);
  const [failed, setFailed] = useState(false);

  // Available Video Count

  const count = sessions.filter((s) => s.videoUrl).length;

  // Search and Filter

  const results = sessions.filter(
    (s) =>
      (!availableOnly || s.videoUrl) &&
      [s.title, s.event]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  );

  return (
    <div className="bg-white text-[#10343A]">

      {/* =====================================
                    HERO SECTION
      ===================================== */}

      <header className="relative grid min-h-[280px] place-items-center overflow-hidden bg-[#10343A] px-5 py-16 text-center text-white md:min-h-[350px]">

        {/* Background Image */}

        <Image
          src="/photo-1523580494863-6f3031224c94.jpg"
          alt=""
          fill
          priority
          className="object-cover"
        />

        {/* Background Overlay */}

        <div className="absolute inset-0 bg-[#062E33]/60" />

        {/* Hero Content */}

        <div className="relative">

          <h1 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">

            Conference{" "}

            <span className="text-[#98F0D5]">
              Videos
            </span>

          </h1>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-white/95 md:text-[17px]">

            Browse keynote talks, panel discussions and
            workshops from Cybrix conferences.

          </p>

        </div>

      </header>

      {/* =====================================
                VIDEO LIBRARY SECTION
      ===================================== */}

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">

        {/* Section Heading */}

        <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Session archive
            </h2>

            <p
              role="status"
              className="mt-2 text-sm text-slate-600"
            >

              {count
                ? `${count} of ${sessions.length} sessions have recordings`
                : "No recordings have been published yet."}

            </p>

          </div>

          {/* Search and Filters */}

          <div className="flex flex-wrap items-center gap-4">

            {/* Available Video Filter */}

            {count > 0 && (

              <label className="flex items-center gap-2 text-sm font-medium">

                <input
                  type="checkbox"
                  checked={availableOnly}
                  onChange={(e) =>
                    setAvailableOnly(e.target.checked)
                  }
                  className="h-4 w-4 accent-teal-700"
                />

                Available only

              </label>

            )}

            {/* Search Input */}

            <label className="relative w-full sm:w-80">

              <Search
                size={18}
                aria-hidden="true"
                className="absolute left-4 top-4 text-teal-700"
              />

              <input
                type="search"
                placeholder="Search sessions or events"
                aria-label="Search sessions or events"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-12 w-full rounded-lg border border-slate-300 bg-slate-50 pl-11 pr-3 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
              />

            </label>

          </div>

        </div>

        {/* =====================================
                   NO SEARCH RESULTS
        ===================================== */}

        {results.length === 0 && (

          <div
            role="status"
            className="py-16 text-center"
          >

            <p>
              No sessions match your filters.
            </p>

            <button
              onClick={() => {
                setQuery("");
                setAvailableOnly(false);
              }}
              className="mt-4 font-semibold text-teal-700 underline"
            >

              Clear filters

            </button>

          </div>

        )}

        {/* =====================================
                    VIDEO CARDS
        ===================================== */}

        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">

          {results.map((s) => (

            <article
              key={s.title}
              className="group relative"
            >

              {/* Video Thumbnail */}

              <div className="relative aspect-video overflow-hidden rounded-xl bg-teal-50">

                <Image
                  src={s.poster}
                  alt=""
                  fill
                  className="object-cover"
                />

                {/* Video Play Icon */}

                {s.videoUrl && (

                  <span className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-full bg-white text-teal-800 shadow-md motion-safe:transition-transform motion-safe:group-hover:scale-110">

                    <Play
                      size={20}
                      fill="currentColor"
                      aria-hidden="true"
                    />

                  </span>

                )}

              </div>

              {/* Conference Name */}

              <p className="mt-4 text-sm font-medium text-[#087568]">

                {s.event}

              </p>

              {/* Video Title */}

              <h3 className="mt-1 text-xl font-bold tracking-tight">

                {s.title}

              </h3>

              {/* Watch Recording */}

              {s.videoUrl ? (

                <button
                  aria-label={`Watch ${s.title}`}
                  onClick={() => {
                    setFailed(false);
                    setActive(s);
                  }}
                  className="mt-3 text-sm font-semibold text-teal-700 after:absolute after:inset-0 after:rounded-xl hover:underline focus-visible:after:ring-2 focus-visible:after:ring-teal-700"
                >

                  Watch recording

                </button>

              ) : (

                <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">

                  <VideoOff
                    size={15}
                    aria-hidden="true"
                  />

                  Recording unavailable

                </p>

              )}

            </article>

          ))}

        </div>

      </section>

      {/* =====================================
                  VIDEO PLAYER POPUP
      ===================================== */}

      <Dialog
        open={!!active}
        onOpenChange={(open) => {
          if (!open) {
            setActive(null);
          }
        }}
      >

        {active && (

          <DialogContent className="max-h-[90dvh] w-[94vw] overflow-y-auto rounded-xl bg-white p-4 sm:max-w-4xl sm:p-6">

            {/* Video Information */}

            <div className="pr-8">

              <DialogTitle className="text-xl text-[#10343A]">

                {active.title}

              </DialogTitle>

              <DialogDescription className="mt-1">

                {active.event}

              </DialogDescription>

            </div>

            {/* Video Player */}

            {failed ? (

              <p
                role="alert"
                className="rounded-lg bg-slate-100 p-6 text-center"
              >

                This recording could not be loaded.

              </p>

            ) : (

              <video
                key={active.videoUrl}
                controls
                autoPlay
                playsInline
                aria-label={active.title}
                poster={active.poster}
                src={active.videoUrl}
                onError={() => setFailed(true)}
                className="aspect-video max-h-[65dvh] w-full rounded-lg bg-black object-contain"
              />

            )}

          </DialogContent>

        )}

      </Dialog>

    </div>
  );
}