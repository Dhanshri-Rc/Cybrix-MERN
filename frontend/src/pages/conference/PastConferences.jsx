import React, { useEffect, useState } from "react";

import {
  ArrowRight,
  Calendar,
  MapPin,
  Search,
} from "lucide-react";

import { getConferences } from "@/services/conferenceService";
import { useToast } from "@/hooks/use-toast";

import Image from "@/compat/image";
import Link from "@/compat/link";

import hero from "../../../public/pastConferences-hero.png";

// Indian Date Formatting

const day = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Kolkata",
});

const label = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

// Filter and Sort Past Conferences

function archive(data) {
  const today = day.format(new Date());

  return data
    .filter((c) => c?.dateObject)
    .map((c) => ({
      ...c,
      start: new Date(c.dateObject),
    }))
    .filter(
      (c) =>
        Number.isFinite(+c.start) &&
        day.format(c.start) < today
    )
    .sort((a, b) => b.start - a.start);
}

export default function PastConferencesPage() {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState("loading");
  const [retry, setRetry] = useState(0);
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");

  const { toast } = useToast();

  // Fetch Conference Data

  useEffect(() => {
    let active = true;

    async function load() {
      setStatus("loading");

      try {
        const data = await getConferences();

        if (!active) return;

        setEvents(archive(data));
        setStatus("ready");

      } catch {
        if (!active) return;

        setStatus("error");

        toast({
          title: "Could not load conferences",
          variant: "destructive",
        });
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [retry, toast]);

  // Search and Group Conferences by Year

  const years = new Map();
  const term = query.trim().toLowerCase();

  for (const c of events) {
    const y = day.format(c.start).slice(0, 4);

    if (!years.has(y)) {
      years.set(y, []);
    }

    const text = [
      c.title,
      c.shortTitle,
      c.location,
    ]
      .join(" ")
      .toLowerCase();

    if ((!year || y === year) && text.includes(term)) {
      years.get(y).push(c);
    }
  }

  const groups = [...years].filter(
    ([, list]) => list.length
  );

  return (
    <div className="bg-white text-[#10343A]">

      {/* =====================================
                    HERO SECTION
      ===================================== */}

      <header className="relative grid min-h-[300px] place-items-center bg-[#10343A] px-5 py-16 text-center text-white md:min-h-[370px]">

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

        <div className="relative">

          <h1 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">

            Past{" "}

            <span className="text-[#98F0D5]">
              Conferences
            </span>

          </h1>

          <p className="mt-4 leading-7 sm:text-[17px]">

            Explore previous Cybrix conferences by topic,
            location or year.

          </p>

        </div>

      </header>

      {/* =====================================
                CONFERENCE ARCHIVE
      ===================================== */}

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-16">

        {/* Section Heading */}

        <div className="flex flex-wrap items-center justify-between gap-4">

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Conference archive
          </h2>

          {/* Upcoming Conferences Link */}

          <Link
            href="/conference/upcoming-conferences"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:underline"
          >

            Upcoming conferences

            <ArrowRight size={17} />

          </Link>

        </div>

        {/* =====================================
                   LOADING STATE
        ===================================== */}

        {status === "loading" && (

          <div
            role="status"
            className="mt-8 space-y-4"
          >

            <span className="sr-only">
              Loading conferences
            </span>

            {[1, 2, 3].map((i) => (

              <div
                key={i}
                className="h-36 rounded-xl bg-slate-100 motion-safe:animate-pulse"
              />

            ))}

          </div>

        )}

        {/* =====================================
                    ERROR STATE
        ===================================== */}

        {status === "error" && (

          <div
            role="alert"
            className="mt-8 rounded-xl bg-teal-50 p-10 text-center"
          >

            <p>
              We couldn’t load the conference archive.
            </p>

            <button
              onClick={() => setRetry((n) => n + 1)}
              className="mt-4 rounded-lg bg-teal-700 px-5 py-3 text-white hover:bg-teal-900"
            >

              Try again

            </button>

          </div>

        )}

        {/* =====================================
                    EMPTY STATE
        ===================================== */}

        {status === "ready" && !events.length && (

          <p className="mt-8 rounded-xl bg-[#F2F8F7] p-10 text-center">

            No past conferences have been added yet.

          </p>

        )}

        {/* =====================================
                 SEARCH AND FILTERS
        ===================================== */}

        {!!events.length && (

          <div className="mt-6 flex flex-wrap gap-3 rounded-xl bg-[#EFF8F5] p-3">

            {/* Search Input */}

            <label className="relative min-w-0 flex-[1_1_16rem]">

              <Search
                aria-hidden="true"
                size={18}
                className="absolute left-4 top-4 text-teal-700"
              />

              <input
                type="search"
                aria-label="Search conferences"
                placeholder="Search title or location"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-12 w-full rounded-lg border border-teal-900/15 bg-white pl-11 pr-3 outline-teal-700"
              />

            </label>

            {/* Year Dropdown */}

            <select
              aria-label="Conference year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="h-12 rounded-lg border border-teal-900/15 bg-white px-4 outline-teal-700"
            >

              <option value="">
                All years
              </option>

              {[...years.keys()].map((y) => (

                <option key={y}>
                  {y}
                </option>

              ))}

            </select>

            {/* Clear Filters */}

            {(query || year) && (

              <button
                className="px-3 text-sm font-semibold text-teal-700 hover:underline"
                onClick={() => {
                  setQuery("");
                  setYear("");
                }}
              >

                Clear filters

              </button>

            )}

          </div>

        )}

        {/* No Search Results */}

        {!!events.length && !groups.length && (

          <p
            role="status"
            className="py-14 text-center"
          >

            No matches. Try another keyword or year.

          </p>

        )}

        {/* =====================================
              YEAR-WISE CONFERENCE LIST
        ===================================== */}

        {groups.map(([y, list]) => (

          <section
            key={y}
            className="mt-10 grid items-start gap-4 md:grid-cols-[7rem_minmax(0,1fr)] md:gap-8"
          >

            {/* Sticky Year Heading */}

            <h3 className="border-l-4 border-teal-600 pl-3 text-3xl font-bold text-teal-800 md:sticky md:top-28">

              {y}

            </h3>

            {/* Conference Listings */}

            <ul className="divide-y divide-slate-200 border-y border-slate-200">

              {list.map((c) => (

                <li key={c.id ?? c._id}>

                  <Link
                    href={`/conference/${c.id ?? c._id}`}
                    className="group grid items-center gap-5 py-6 focus-visible:outline-teal-700 sm:grid-cols-[10rem_minmax(0,1fr)] lg:grid-cols-[13rem_minmax(0,1fr)]"
                  >

                    {/* Conference Image */}

                    <div className="relative aspect-video overflow-hidden rounded-xl bg-[#F3F8F7] sm:aspect-[4/3]">

                      <Image
                        src={c.imageSrc || hero}
                        alt=""
                        fill
                        className="object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                      />

                    </div>

                    {/* Conference Information */}

                    <div className="min-w-0 [overflow-wrap:anywhere]">

                      {/* Date and Location */}

                      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">

                        <span className="flex items-center gap-2">

                          <Calendar
                            size={16}
                            className="shrink-0 text-teal-700"
                          />

                          {c.date || label.format(c.start)}

                        </span>

                        {c.location && (

                          <span className="flex items-center gap-2">

                            <MapPin
                              size={16}
                              className="shrink-0 text-teal-700"
                            />

                            {c.location}

                          </span>

                        )}

                      </div>

                      {/* Conference Title */}

                      <h4 className="mt-3 text-lg font-bold leading-snug group-hover:text-teal-700 lg:text-xl">

                        {c.title}

                      </h4>

                      {/* Conference Description */}

                      {c.description && (

                        <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">

                          {c.description}

                        </p>

                      )}

                      {/* View Conference */}

                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-700">

                        View conference

                        <ArrowRight
                          size={16}
                          className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                        />

                      </span>

                    </div>

                  </Link>

                </li>

              ))}

            </ul>

          </section>

        ))}

      </section>

    </div>
  );
}