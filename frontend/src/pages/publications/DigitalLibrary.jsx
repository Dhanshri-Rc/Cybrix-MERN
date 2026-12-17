import React, { useEffect, useState } from "react";

import {
  BookOpen,
  ChevronDown,
  Search,
  LibraryBig,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import Image from "@/compat/image";
import { getJournals } from "@/services/journalService";


// =========================================
// JOURNAL CONFIGURATION
// =========================================

const batch = 8;

const title = (journal) =>
  journal.journalName?.trim() || "Untitled journal";


// =========================================
// DIGITAL LIBRARY PAGE
// =========================================

export default function DigitalLibraryPage() {

  const [journals, setJournals] = useState([]);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);
  const [filter, setFilter] = useState("");
  const [order, setOrder] = useState("default");
  const [limit, setLimit] = useState(batch);


  // =========================================
  // FETCH JOURNALS
  // =========================================

  useEffect(() => {

    let active = true;

    async function load() {

      try {

        const data = await getJournals();

        if (!active) return;

        if (!Array.isArray(data)) {
          throw new Error("Unexpected journal data");
        }

        setJournals(data.filter(Boolean));
        setStatus("ready");

      } catch (error) {

        if (active) {

          console.error("Failed to fetch journals", error);

          setStatus("error");

        }

      }

    }

    load();

    return () => {
      active = false;
    };

  }, [attempt]);


  // =========================================
  // SEARCH FUNCTIONALITY
  // =========================================

  function search(value) {

    setFilter(value);
    setLimit(batch);

  }


  const query = filter.trim().toLowerCase();

  const results = journals.filter((journal) =>

    [title(journal), journal.description].some((value) =>

      String(value ?? "")
        .toLowerCase()
        .includes(query)

    )

  );


  // =========================================
  // SORT JOURNALS
  // =========================================

  if (order !== "default") {

    results.sort((a, b) =>

      title(a).localeCompare(title(b), "en", {
        numeric: true,
        sensitivity: "base",
      }) * (order === "az" ? 1 : -1)

    );

  }


  return (

    <div className="overflow-hidden bg-white text-[#10343A]">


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
            src="/Cinematic Teal Library Study.png"
            alt=""
            priority
            fill
            className="object-cover object-center
            transition-transform duration-700 ease-in-out
            motion-safe:group-hover/hero:scale-105"
          />

        </div>


        {/* Hero Overlay */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0
          bg-gradient-to-r from-[#092F35]/55
          via-[#092F35]/55 to-[#092F35]/55"
        />


        {/* Hero Content */}

        <div className="container relative z-10 mx-auto px-5 md:px-6">

          <div className="digital-library-hero-content
            mx-auto max-w-5xl">


            {/* Small Heading */}

            <span className="inline-flex items-center gap-3
              text-xs font-semibold uppercase tracking-[0.2em]
              text-[#5EEAD4] md:text-sm">

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

              Explore · Discover · Learn

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

            </span>


            {/* Hero Title */}

            <h1 className="mt-5 text-3xl font-bold
              leading-tight tracking-tight !text-white
              sm:text-4xl md:text-5xl lg:text-6xl">

              Digital{" "}

              <span className="text-[#86E3CD]">

                Library

              </span>

            </h1>


            {/* Hero Description */}

            <p className="mx-auto mt-5 max-w-3xl
              text-base leading-relaxed text-white/90
              md:text-lg">

              Browse Cybrix journals and find publications
              in your field.

            </p>

          </div>

        </div>

      </section>


      {/* =====================================
                JOURNAL COLLECTION
      ===================================== */}

      <section
        aria-labelledby="collection"
        className="w-full bg-[#F2F8F7] py-10 md:py-14"
      >

        <div className="container mx-auto max-w-7xl px-5 md:px-6">


          {/* SECTION HEADING */}

          <div className="mx-auto max-w-3xl text-center">

            <div className="flex items-center justify-center gap-3">

              <span className="h-px w-7 bg-[#0F766E]" />

              <span className="text-xs font-semibold uppercase
                tracking-[0.18em] text-[#0F766E]">

                Academic Publications

              </span>

              <span className="h-px w-7 bg-[#0F766E]" />

            </div>


            <h2
              id="collection"
              className="mt-3 text-2xl font-bold
              tracking-tight text-[#10343A]
              sm:text-3xl lg:text-4xl"
            >

              Journal{" "}

              <span className="text-[#0F766E]">

                collection

              </span>

            </h2>


            <div className="mx-auto mt-4 h-[3px] w-12
              rounded-full bg-[#0F766E]"
            />

          </div>


          {/* =====================================
                   SEARCH AND FILTER BAR
          ===================================== */}

          <div className="mt-8 rounded-xl border
            border-[#D5E5E2] bg-white p-4 shadow-sm
            md:p-5">

            <div className="flex flex-col gap-4
              lg:flex-row lg:items-center
              lg:justify-between">


              {/* Collection Status */}

              <div className="flex min-w-0 items-center gap-3">

                <div className="flex h-11 w-11 shrink-0
                  items-center justify-center rounded-lg
                  bg-[#D1F2E8] text-[#0F766E]">

                  <LibraryBig size={22} aria-hidden="true" />

                </div>


                <div>

                  <p className="text-sm font-bold
                    text-[#10343A] md:text-base">

                    Journal collection

                  </p>


                  <p
                    role="status"
                    className="mt-1 text-xs leading-5
                    text-muted-foreground sm:text-sm"
                  >

                    {status === "loading"

                      ? "Loading journals…"

                      : status === "error"

                        ? "Library unavailable"

                        : results.length

                          ? `Showing ${Math.min(
                              limit,
                              results.length
                            )} of ${results.length} journal${
                              results.length === 1 ? "" : "s"
                            }`

                          : "No journals found"}

                  </p>

                </div>

              </div>


              {/* SEARCH AND SORT CONTROLS */}

              <div className="flex w-full flex-col gap-3
                sm:flex-row lg:w-[58%]">


                {/* Search Input */}

                <label className="relative min-w-0 flex-1">

                  <Search
                    aria-hidden="true"
                    size={19}
                    className="pointer-events-none absolute
                    left-4 top-1/2 -translate-y-1/2
                    text-[#0F766E]"
                  />

                  <input
                    type="search"
                    aria-label="Search by title or keyword"
                    placeholder="Search by title or keyword"
                    value={filter}
                    onChange={(e) => search(e.target.value)}
                    className="h-12 w-full rounded-lg
                    border border-[#D5E5E2] bg-[#F8FBFA]
                    pl-11 pr-4 text-sm text-[#10343A]
                    outline-none transition-all duration-300
                    placeholder:text-slate-400
                    focus:border-[#0F766E]
                    focus:bg-white focus:ring-2
                    focus:ring-[#0F766E]/10"
                  />

                </label>


                {/* Sort Dropdown */}

                <div className="relative w-full shrink-0 sm:w-44">

                  <select
                    aria-label="Sort journals"
                    value={order}
                    onChange={(e) => {

                      setOrder(e.target.value);
                      setLimit(batch);

                    }}
                    className="h-12 w-full cursor-pointer
                    appearance-none rounded-lg
                    border border-[#D5E5E2] bg-[#F8FBFA]
                    pl-4 pr-10 text-sm font-medium
                    text-[#10343A] outline-none
                    transition-all duration-300
                    focus:border-[#0F766E]
                    focus:ring-2 focus:ring-[#0F766E]/10"
                  >

                    <option value="default">

                      Default order

                    </option>

                    <option value="az">

                      Title A–Z

                    </option>

                    <option value="za">

                      Title Z–A

                    </option>

                  </select>


                  <ChevronDown
                    size={17}
                    aria-hidden="true"
                    className="pointer-events-none absolute
                    right-3 top-1/2 -translate-y-1/2
                    text-[#0F766E]"
                  />

                </div>

              </div>

            </div>

          </div>


          {/* =====================================
                    LOADING STATE
          ===================================== */}

          {status === "loading" ? (

            <div
              aria-hidden="true"
              className="mt-6 grid gap-5 lg:grid-cols-2"
            >

              {[1, 2, 3, 4].map((i) => (

                <div
                  key={i}
                  className="flex gap-4 rounded-xl border
                  border-[#D5E5E2] bg-white p-4
                  motion-safe:animate-pulse sm:gap-5 sm:p-5"
                >

                  {/* Image Skeleton */}

                  <div className="h-32 w-24 shrink-0
                    rounded-lg bg-[#E5F0ED]
                    sm:h-40 sm:w-32"
                  />


                  {/* Text Skeleton */}

                  <div className="flex flex-1 flex-col
                    justify-center gap-3">

                    <div className="h-4 w-4/5 rounded bg-[#E5F0ED]" />

                    <div className="h-4 w-3/5 rounded bg-[#E5F0ED]" />

                    <div className="mt-2 h-3 w-full rounded bg-[#EDF5F3]" />

                    <div className="h-3 w-full rounded bg-[#EDF5F3]" />

                    <div className="h-3 w-2/3 rounded bg-[#EDF5F3]" />

                  </div>

                </div>

              ))}

            </div>


          /* =====================================
                     ERROR STATE
          ===================================== */

          ) : status === "error" ? (

            <div
              role="alert"
              className="mt-6 rounded-xl border
              border-[#D5E5E2] bg-white px-5 py-14
              text-center shadow-sm"
            >

              <div className="mx-auto flex h-16 w-16
                items-center justify-center rounded-full
                bg-[#FFF1E8] text-[#AB532F]">

                <AlertCircle size={30} aria-hidden="true" />

              </div>


              <p className="mt-5 text-lg font-bold
                text-[#10343A]">

                We couldn’t load the journal collection.

              </p>


              <button
                type="button"
                onClick={() => {

                  setStatus("loading");
                  setAttempt((n) => n + 1);

                }}
                className="group mt-5 inline-flex items-center
                justify-center gap-2 rounded-lg
                bg-[#0F766E] px-5 py-2.5 text-sm
                font-semibold text-white transition-all
                duration-300 hover:bg-[#115E59]
                hover:shadow-md
                focus-visible:ring-2
                focus-visible:ring-[#0F766E]
                focus-visible:ring-offset-2"
              >

                <RefreshCw
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-500
                  motion-safe:group-hover:rotate-180"
                />

                Try again

              </button>

            </div>


          /* =====================================
                     EMPTY STATE
          ===================================== */

          ) : !results.length ? (

            <div className="mt-6 rounded-xl border
              border-[#D5E5E2] bg-white px-5 py-14
              text-center shadow-sm">


              <div className="mx-auto flex h-16 w-16
                items-center justify-center rounded-full
                bg-[#D1F2E8] text-[#0F766E]">

                <BookOpen size={30} aria-hidden="true" />

              </div>


              {journals.length ? (

                <>

                  <p className="mt-5 text-base font-semibold
                    text-[#10343A]">

                    Try a different title or a broader keyword.

                  </p>


                  <button
                    type="button"
                    onClick={() => search("")}
                    className="mt-4 rounded-lg
                    border border-[#0F766E] px-5 py-2.5
                    text-sm font-semibold text-[#0F766E]
                    transition-colors duration-300
                    hover:bg-[#0F766E] hover:text-white"
                  >

                    Clear search

                  </button>

                </>

              ) : (

                <p className="mt-5 text-base font-semibold
                  text-[#10343A]">

                  No journals have been added yet.

                </p>

              )}

            </div>


          /* =====================================
                    JOURNAL CARDS
          ===================================== */

          ) : (

            <>

              <ul className="mt-6 grid items-start gap-5
                lg:grid-cols-2 lg:gap-6">


                {results.slice(0, limit).map((journal, index) => (

                  <li
                    key={
                      journal.id ||
                      journal._id ||
                      title(journal) + index
                    }
                    className="group/card relative grid min-w-0
                    grid-cols-[5rem_minmax(0,1fr)]
                    gap-4 overflow-hidden rounded-xl
                    border border-[#D5E5E2] bg-white
                    p-4 shadow-sm transition-all
                    duration-500 ease-out
                    hover:border-[#0F766E]/40
                    hover:shadow-lg
                    motion-safe:hover:-translate-y-1
                    sm:grid-cols-[8rem_minmax(0,1fr)]
                    sm:gap-5 sm:p-5"
                  >


                    {/* JOURNAL COVER */}

                    <div className="relative self-start
                      overflow-hidden rounded-lg
                      border border-[#E1ECE9]
                      bg-[#F2F8F7]">


                      <div className="relative grid aspect-[3/4]
                        w-full place-items-center
                        overflow-hidden">


                        {journal.imageSrc ? (

                          <Image
                            src={journal.imageSrc}
                            alt=""
                            fill
                            className="object-contain p-2
                            transition-transform duration-700
                            ease-in-out
                            motion-safe:group-hover/card:scale-105"
                          />

                        ) : (

                          <BookOpen
                            aria-hidden="true"
                            className="h-9 w-9 text-[#0F766E]"
                          />

                        )}

                      </div>

                    </div>


                    {/* JOURNAL CONTENT */}

                    <div className="flex min-w-0 flex-col
                      [overflow-wrap:anywhere]">


                      {/* Journal Title */}

                      <h3 className="text-base font-bold
                        leading-6 text-[#10343A]
                        transition-colors duration-300
                        group-hover/card:text-[#0F766E]
                        sm:text-lg">

                        {title(journal)}

                      </h3>


                      {/* Title Divider */}

                      <div className="mt-3 h-[2px] w-8
                        rounded-full bg-[#0F766E]
                        transition-all duration-500
                        group-hover/card:w-14"
                      />


                      {/* JOURNAL DESCRIPTION */}

                      {journal.description ? (

                        <details
                          name="journal-description"
                          className="group/details mt-3"
                        >


                          <summary className="cursor-pointer
                            list-none rounded-md
                            focus-visible:outline
                            focus-visible:outline-2
                            focus-visible:outline-[#0F766E]
                            focus-visible:outline-offset-4
                            [&::-webkit-details-marker]:hidden">


                            {/* Short Description */}

                            <span className="line-clamp-3
                              text-sm leading-6
                              text-muted-foreground
                              group-open/details:hidden">

                              {journal.description}

                            </span>


                            {/* Expand / Collapse Button */}

                            <span className="mt-3 inline-flex
                              items-center justify-center
                              gap-2 rounded-md
                              bg-[#E7F5F1] px-3 py-2
                              text-xs font-semibold
                              text-[#0F766E]
                              transition-colors duration-300
                              hover:bg-[#D1F2E8]">


                              <span className="group-open/details:hidden">

                                Journal details

                              </span>


                              <span className="hidden
                                group-open/details:inline">

                                Hide details

                              </span>


                              <ChevronDown
                                size={15}
                                aria-hidden="true"
                                className="shrink-0
                                transition-transform duration-300
                                group-open/details:rotate-180"
                              />

                            </span>

                          </summary>


                          {/* Full Description */}

                          <p className="mt-3 whitespace-pre-line
                            border-t border-[#E5EEEC]
                            pt-3 text-sm leading-7
                            text-muted-foreground">

                            {journal.description}

                          </p>

                        </details>

                      ) : (

                        <p className="mt-3 text-sm
                          text-muted-foreground">

                          Description unavailable.

                        </p>

                      )}

                    </div>


                    {/* Animated Bottom Border */}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute
                      bottom-0 left-0 h-[3px] w-0
                      bg-[#0F766E] transition-all
                      duration-500 group-hover/card:w-full"
                    />

                  </li>

                ))}

              </ul>


              {/* =====================================
                       LOAD MORE JOURNALS
              ===================================== */}

              {results.length > limit && (

                <div className="mt-8 flex justify-center">

                  <button
                    type="button"
                    onClick={() => setLimit((n) => n + batch)}
                    className="group inline-flex items-center
                    justify-center gap-3 rounded-lg
                    border border-[#0F766E] bg-[#0F766E]
                    px-6 py-3 text-sm font-semibold
                    text-white transition-all duration-300
                    motion-safe:hover:-translate-y-1
                    hover:bg-[#115E59] hover:shadow-md
                    focus-visible:ring-2
                    focus-visible:ring-[#0F766E]
                    focus-visible:ring-offset-2"
                  >

                    Load more journals

                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className="transition-transform duration-300
                      motion-safe:group-hover:translate-y-1"
                    />

                  </button>

                </div>

              )}

            </>

          )}

        </div>

      </section>

    </div>

  );

}