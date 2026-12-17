import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  LayoutGrid,
  List,
  ArrowRight,
  BookOpen,
  Pause,
  Play,
  Search,
  X,
  ChevronDown,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { getJournals } from "@/services/journalService";
import { useToast } from "@/hooks/use-toast";

// ==========================================
// HERO IMAGES
// ==========================================

const photos = [
  "/Teal-Toned Library Study Workspace-1.png",
  "/Modern Teal Library Atrium-2.png",
  "/Modern Study Desk with Academic Journals.png",
];

// ==========================================
// JOURNAL FILTERING
// ==========================================

function filterJournals(journals, filter, order) {
  const terms = filter.trim().toLowerCase().split(/\s+/);

  const matches = journals.filter((journal) => {
    const text = [
      journal.journalName,
      journal.description,
    ]
      .join(" ")
      .toLowerCase();

    return terms.every((term) => text.includes(term));
  });

  if (order === "default") return matches;

  const direction = order === "az" ? 1 : -1;

  const collator = new Intl.Collator("en", {
    sensitivity: "base",
    numeric: true,
  });

  return matches.sort(
    (a, b) =>
      direction *
      collator.compare(
        a.journalName || "",
        b.journalName || ""
      )
  );
}

// ==========================================
// IMAGE ERROR HANDLING
// ==========================================

function handleCoverError(event) {
  const image = event.currentTarget;

  if (image.getAttribute("src") !== "/image-unavailable.svg") {
    image.src = "/image-unavailable.svg";
  }
}

// ==========================================
// PUBLICATIONS PAGE
// ==========================================

export default function PublicationsPage() {
  const { toast } = useToast();
  const search = useRef(null);

  const [journals, setJournals] = useState([]);
  const [filter, setFilter] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState("loading");
  const [slide, setSlide] = useState(0);

  const [paused, setPaused] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const [order, setOrder] = useState("default");
  const [listView, setListView] = useState(false);

  // ORIGINAL SLIDESHOW LOGIC

useEffect(() => {
  if (paused) return;

  const timer = setInterval(() => {
    setSlide((current) => (current + 1) % photos.length);
  }, 3000);

  return () => clearInterval(timer);
}, [paused]);

  // ORIGINAL JOURNAL FETCHING LOGIC

  useEffect(() => {
    let active = true;

    async function loadJournals() {
      setStatus("loading");

      try {
        const data = await getJournals();

        if (!active) return;

        if (!Array.isArray(data)) {
          throw new Error("Invalid journal response");
        }

        setJournals(data.filter(Boolean));
        setStatus("ready");
      } catch (error) {
        if (!active) return;

        setStatus("error");

        toast({
          title: "Could not load journals",
          description: "Please try again.",
          variant: "destructive",
        });

        console.error("Failed to fetch journals", error);
      }
    }

    loadJournals();

    return () => {
      active = false;
    };
  }, [attempt, toast]);

  const results = filterJournals(journals, filter, order);

  function clearSearch() {
    setFilter("");
    search.current?.focus();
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
         py-16 text-center text-white
        md:min-h-[420px] md:py-20"
      >

        {/* Background Slideshow */}

     {/* Background Slideshow */}

<div className="absolute inset-0 overflow-hidden bg-[#10343A]">

  {photos.map((src, index) => (

    <div
      key={src}
      className={`absolute inset-0 transition-opacity
        duration-1000 ease-in-out
        motion-reduce:transition-none
        ${
          slide === index
            ? "opacity-100"
            : "opacity-0"
        }`}
    >

      <img
        src={src}
        alt=""
        fetchPriority={index === 0 ? "high" : "auto"}
        className="h-full w-full object-cover
        object-center transition-transform
        duration-1000 ease-in-out
        motion-safe:group-hover/hero:scale-105"
      />

    </div>

  ))}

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

          <div className="publications-hero-content mx-auto max-w-4xl">

            <span className="inline-flex items-center gap-3
              text-xs font-semibold uppercase
              tracking-[0.2em] text-[#5EEAD4] md:text-sm">

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

              Research · Knowledge · Publications

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

            </span>

            <h1 className="mt-5 text-3xl font-bold
              leading-tight tracking-tight !text-white
              sm:text-4xl md:text-5xl lg:text-6xl">

              Our{" "}

              <span className="text-[#86E3CD]">
                Publications
              </span>

            </h1>

            <p className="mx-auto mt-5 max-w-3xl
              text-base leading-relaxed text-white/90
              md:text-lg">

              Explore our collection of peer-reviewed journals
              and find research in your field.

            </p>

          </div>

        </div>

      

      </section>


      {/* =====================================
                  JOURNAL DIRECTORY
      ===================================== */}

      <section
        aria-labelledby="journal-heading"
        className="w-full bg-[#F5FAF9] py-9 md:py-14"
      >

        <div className="container mx-auto max-w-7xl px-5 md:px-6">

          {/* SECTION HEADING */}

          <div className="mx-auto max-w-3xl text-center">

            <div className="flex items-center justify-center gap-3">

              <span className="h-px w-7 bg-[#0F766E]" />

              <span className="text-xs font-semibold uppercase
                tracking-[0.18em] text-[#0F766E]">

                Academic Journals

              </span>

              <span className="h-px w-7 bg-[#0F766E]" />

            </div>

            <h2
              id="journal-heading"
              className="mt-3 text-2xl font-bold
              tracking-tight text-[#10343A]
              sm:text-3xl lg:text-4xl"
            >

              Journal{" "}

              <span className="text-[#0F766E]">
                Directory
              </span>

            </h2>

            <div className="mx-auto mt-4 h-[3px] w-12
              rounded-full bg-[#0F766E]"
            />

          </div>


          {/* =====================================
                    SEARCH TOOLBAR
          ===================================== */}

          <div className="mt-8 rounded-xl border
            border-[#D5E5E2] bg-white p-4 shadow-sm
            md:p-5">

            <div className="flex flex-col gap-4
              xl:flex-row xl:items-center xl:justify-between">

              {/* Journal Count */}

              <div className="flex min-w-0 items-center gap-3">

                <div className="flex h-11 w-11 shrink-0
                  items-center justify-center rounded-lg
                  bg-[#D1F2E8] text-[#0F766E]">

                  <BookOpen size={22} aria-hidden="true" />

                </div>

                <div className="min-w-0">

                  <h3 className="text-sm font-bold
                    text-[#10343A] sm:text-base">

                    Journal collection

                  </h3>

                  <p
                    role="status"
                    className="mt-1 text-xs text-slate-500 sm:text-sm"
                  >

                    {status === "loading"
                      ? "Loading journals…"
                      : status === "error"
                      ? "The directory is currently unavailable."
                      : filter.trim()
                      ? `Showing ${results.length} of ${journals.length} journals`
                      : `${journals.length} ${
                          journals.length === 1
                            ? "journal"
                            : "journals"
                        } available`}

                  </p>

                </div>

              </div>


              {/* Search, Sort and Layout Controls */}

              <div className="flex min-w-0 flex-wrap
                items-center gap-3 xl:w-[660px]">

                {/* Search Input */}

                <div
                  role="search"
                  className="relative w-full
                  sm:w-auto sm:min-w-[180px] sm:flex-1"
                >

                  <Search
                    size={19}
                    aria-hidden="true"
                    className="pointer-events-none absolute
                    left-3.5 top-1/2 -translate-y-1/2
                    text-[#0F766E]"
                  />

                  <input
                    ref={search}
                    value={filter}
                    onChange={(event) =>
                      setFilter(event.target.value)
                    }
                    aria-label="Search journals by title or description"
                    aria-controls="journal-results"
                    placeholder="Search by title or topic"
                    inputMode="search"
                    className="h-11 w-full rounded-lg
                    border border-[#D5E5E2] bg-[#F8FBFA]
                    pl-10 pr-10 text-sm text-[#10343A]
                    outline-none transition-all duration-300
                    placeholder:text-slate-400
                    focus:border-[#0F766E]
                    focus:ring-2 focus:ring-[#0F766E]/15"
                  />

                  {filter && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      aria-label="Clear search"
                      className="absolute right-1 top-1/2
                      grid h-9 w-9 -translate-y-1/2
                      place-items-center rounded-md
                      text-slate-500 transition-colors
                      hover:bg-[#D1F2E8]
                      hover:text-[#0F766E]"
                    >
                      <X size={16} />
                    </button>
                  )}

                </div>


                {/* Sorting Dropdown */}

                <div className="relative min-w-0 flex-1 sm:flex-none">

                  <select
                    aria-label="Sort journals"
                    value={order}
                    onChange={(event) =>
                      setOrder(event.target.value)
                    }
                    className="h-11 w-full appearance-none
                    rounded-lg border border-[#D5E5E2]
                    bg-[#F8FBFA] pl-3 pr-9 text-sm
                    font-medium text-[#10343A]
                    outline-none transition-all duration-300
                    focus:border-[#0F766E]
                    focus:ring-2 focus:ring-[#0F766E]/15
                    sm:w-[155px]"
                  >

                    <option value="default">Default order</option>
                    <option value="az">Title A–Z</option>
                    <option value="za">Title Z–A</option>

                  </select>

                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className="pointer-events-none absolute
                    right-3 top-1/2 -translate-y-1/2
                    text-[#0F766E]"
                  />

                </div>


                {/* Grid / List Toggle */}

                <div
                  role="group"
                  aria-label="Journal layout"
                  className="flex shrink-0 rounded-lg
                  border border-[#D5E5E2] bg-[#F2F8F7] p-1"
                >

                  {[LayoutGrid, List].map((Icon, index) => (

                    <button
                      key={index}
                      type="button"
                      aria-label={
                        index === 0 ? "Grid view" : "List view"
                      }
                      aria-pressed={listView === (index === 1)}
                      onClick={() => setListView(index === 1)}
                      className="grid h-9 w-9 place-items-center
                      rounded-md text-[#0F766E]
                      transition-all duration-300
                      hover:bg-[#D1F2E8]
                      aria-pressed:bg-[#0F766E]
                      aria-pressed:text-white
                      focus-visible:ring-2
                      focus-visible:ring-[#0F766E]"
                    >

                      <Icon size={18} aria-hidden="true" />

                    </button>

                  ))}

                </div>

              </div>

            </div>

          </div>


          {/* =====================================
                    JOURNAL RESULTS
          ===================================== */}

          <div
            id="journal-results"
            aria-busy={status === "loading"}
            className="mt-6"
          >

            {/* LOADING STATE */}

            {status === "loading" ? (

              <div
                aria-hidden="true"
                className={
                  listView
                    ? "grid gap-4"
                    : "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                }
              >

                {[1, 2, 3].map((id) => (

                  <div
                    key={id}
                    className={`overflow-hidden rounded-xl
                      border border-[#D5E5E2] bg-white
                      p-5 motion-safe:animate-pulse
                      ${
                        listView
                          ? "flex items-center gap-5"
                          : ""
                      }`}
                  >

                    <div className={`rounded-lg bg-[#E5F1EE]
                      ${
                        listView
                          ? "h-28 w-20 shrink-0"
                          : "h-48 w-full"
                      }`}
                    />

                    <div className={`min-w-0 flex-1 space-y-3
                      ${listView ? "" : "mt-5"}`}>

                      <div className="h-4 w-3/4 rounded bg-[#E5F1EE]" />
                      <div className="h-3 w-full rounded bg-[#E5F1EE]" />
                      <div className="h-3 w-5/6 rounded bg-[#E5F1EE]" />
                      <div className="h-3 w-1/3 rounded bg-[#E5F1EE]" />

                    </div>

                  </div>

                ))}

              </div>


            /* ERROR STATE */

            ) : status === "error" ? (

              <div className="rounded-xl border
                border-[#D5E5E2] bg-white px-5 py-12
                text-center shadow-sm">

                <div className="mx-auto flex h-14 w-14
                  items-center justify-center rounded-full
                  bg-[#FFF1E8] text-[#AB532F]">

                  <AlertCircle size={26} />

                </div>

                <p className="mt-4 text-base font-semibold
                  text-[#10343A]">

                  The directory is currently unavailable.

                </p>

                <button
                  type="button"
                  onClick={() => setAttempt((n) => n + 1)}
                  className="mt-5 inline-flex items-center
                  gap-2 rounded-lg bg-[#0F766E]
                  px-5 py-2.5 text-sm font-semibold
                  text-white transition-colors duration-300
                  hover:bg-[#115E59]"
                >

                  <RefreshCw size={16} />

                  Try again

                </button>

              </div>


            /* EMPTY STATE */

            ) : results.length === 0 ? (

              <div className="rounded-xl border
                border-[#D5E5E2] bg-white px-5 py-12
                text-center shadow-sm">

                <div className="mx-auto flex h-16 w-16
                  items-center justify-center rounded-full
                  bg-[#D1F2E8] text-[#0F766E]">

                  <BookOpen size={28} aria-hidden="true" />

                </div>

                <p className="mt-4 font-semibold text-[#10343A]">

                  {journals.length
                    ? "No journals match your search."
                    : "No journals are available yet."}

                </p>

                {journals.length > 0 && (

                  <button
                    type="button"
                    onClick={clearSearch}
                    className="mt-4 inline-flex items-center
                    justify-center rounded-lg bg-[#E3F4EF]
                    px-5 py-2.5 text-sm font-semibold
                    text-[#0F766E] transition-colors
                    duration-300 hover:bg-[#D1F2E8]"
                  >

                    Show all journals

                  </button>

                )}

              </div>


            /* JOURNAL CARDS */

            ) : (

              <div className={
                listView
                  ? "grid gap-4"
                  : "grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
              }>

                {results.map((journal, index) => {

                  const title =
                    journal.journalName || "Untitled journal";

                  const cover =
                    journal.imageSrc || "/image-unavailable.svg";

                  const description =
                    journal.description ||
                    "No description has been added yet.";

                  return (

                    <article
                      key={journal.id ?? journal._id ?? `${title}-${index}`}
                      className={`group relative flex h-full
                        min-w-0 overflow-hidden rounded-xl
                        border border-[#D5E5E2] bg-white
                        shadow-sm transition-all duration-500
                        ease-out hover:border-[#0F766E]/40
                        hover:shadow-lg
                        motion-safe:hover:-translate-y-1
                        ${
                          listView
                            ? "flex-row items-stretch gap-3 p-3 sm:gap-5 sm:p-4"
                            : "flex-col"
                        }`}
                    >

                      {/* JOURNAL COVER */}

                      <div className={`relative flex shrink-0
                        items-center justify-center
                        overflow-hidden bg-gradient-to-br
                        from-[#F4F9F7] to-[#E5F1EE]
                        ${
                          listView
                            ? "min-h-[130px] w-24 self-stretch rounded-lg p-2 sm:w-36 sm:p-3"
                            : "h-[220px] w-full p-5 sm:h-[230px]"
                        }`}
                      >

                        <img
                          src={cover}
                          alt={`${title} cover`}
                          loading="lazy"
                          onError={handleCoverError}
                          className="h-full max-h-[210px] w-full
                          object-contain drop-shadow-md
                          transition-transform duration-700
                          ease-in-out
                          motion-safe:group-hover:scale-105"
                        />

                      </div>


                      {/* JOURNAL INFORMATION */}

                      <div className={`flex min-w-0 flex-1 flex-col
                        ${
                          listView
                            ? "py-2 pr-1 sm:py-3 sm:pr-3"
                            : "p-5"
                        }`}
                      >

                        <h3 className={`font-bold leading-6
                          text-[#10343A]
                          [overflow-wrap:anywhere]
                          transition-colors duration-300
                          group-hover:text-[#0F766E]
                          ${
                            listView
                              ? "text-sm sm:text-lg"
                              : "text-base sm:text-lg"
                          }`}
                        >

                          {title}

                        </h3>


                        {/* Animated Divider */}

                        <div className="mt-3 h-[2px] w-8
                          rounded-full bg-[#0F766E]
                          transition-all duration-500
                          group-hover:w-14"
                        />


                        {/* Description */}

                        <p className="mb-4 mt-3 line-clamp-3
                          text-sm leading-6 text-slate-600
                          [overflow-wrap:anywhere]">

                          {description}

                        </p>


                        {/* JOURNAL DETAILS DIALOG */}

                        <Dialog>

                          <div className="mt-auto border-t
                            border-[#E5EEEC] pt-3">

                            <DialogTrigger asChild>

                              <button
                                type="button"
                                aria-label={`Explore ${title}`}
                                className="group/btn inline-flex
                                min-h-10 w-fit max-w-full
                                items-center justify-center gap-2
                                rounded-lg bg-[#E5F4EF]
                                px-4 py-2 text-xs font-semibold
                                text-[#0F766E]
                                transition-all duration-300
                                hover:bg-[#0F766E]
                                hover:text-white
                                focus-visible:ring-2
                                focus-visible:ring-[#0F766E]
                                sm:text-sm"
                              >

                                View details

                                <ArrowRight
                                  size={16}
                                  aria-hidden="true"
                                  className="shrink-0
                                  transition-transform duration-300
                                  motion-safe:group-hover/btn:translate-x-1"
                                />

                              </button>

                            </DialogTrigger>

                          </div>


                          {/* DETAILS POPUP */}

                          <DialogContent
                            className="max-h-[85dvh] w-[92vw]
                            max-w-2xl grid-cols-1 gap-0
                            overflow-y-auto rounded-xl
                            border border-[#D5E5E2]
                            bg-white p-0 text-[#10343A]"
                          >

                            {/* Popup Journal Cover */}

                            <div className="flex min-h-[200px]
                              items-center justify-center
                              bg-gradient-to-br from-[#F2F8F7]
                              to-[#D1F2E8] px-6 py-6">

                              <img
                                src={cover}
                                alt={`${title} cover`}
                                onError={handleCoverError}
                                className="h-44 max-w-full
                                object-contain drop-shadow-lg
                                sm:h-52"
                              />

                            </div>


                            {/* Popup Content */}

                            <div className="p-5 sm:p-7">

                              <DialogTitle
                                className="text-xl font-bold
                                leading-tight text-[#10343A]
                                [overflow-wrap:anywhere]
                                sm:text-2xl"
                              >

                                {title}

                              </DialogTitle>

                              <div className="mt-4 h-[3px] w-10
                                rounded-full bg-[#0F766E]"
                              />

                              <DialogDescription
                                className="mt-4 whitespace-pre-line
                                text-sm leading-7 text-slate-600
                                [overflow-wrap:anywhere]"
                              >

                                {description}

                              </DialogDescription>


                              {/* Digital Library Button */}

                              <div className="mt-6 border-t
                                border-[#E5EEEC] pt-5">

                                <Link
                                  to="/publications/digital-library"
                                  className="group/link inline-flex
                                  w-fit max-w-full items-center
                                  justify-center gap-2 rounded-lg
                                  bg-[#0F766E] px-5 py-2.5
                                  text-sm font-semibold
                                  !text-white transition-all
                                  duration-300 hover:bg-[#115E59]
                                  hover:shadow-md"
                                >

                                  Open Digital Library

                                  <ArrowRight
                                    size={16}
                                    aria-hidden="true"
                                    className="shrink-0
                                    transition-transform duration-300
                                    motion-safe:group-hover/link:translate-x-1"
                                  />

                                </Link>

                              </div>

                            </div>

                          </DialogContent>

                        </Dialog>

                      </div>


                      {/* Animated Bottom Border */}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute
                        bottom-0 left-0 h-[3px] w-0
                        bg-[#0F766E] transition-all
                        duration-500 group-hover:w-full"
                      />

                    </article>

                  );

                })}

              </div>

            )}

          </div>


          {/* =====================================
                  JOURNAL SUPPORT BLOCK
          ===================================== */}

          <div className="mt-8 flex flex-col items-center
            justify-between gap-4 rounded-xl
            border border-[#D5E5E2] bg-white
            px-5 py-5 text-center shadow-sm
            sm:flex-row sm:px-6 sm:text-left">

            <div className="flex flex-col items-center
              gap-3 sm:flex-row">

              <div className="flex h-11 w-11 shrink-0
                items-center justify-center rounded-lg
                bg-[#D1F2E8] text-[#0F766E]">

                <BookOpen size={22} aria-hidden="true" />

              </div>

              <p className="text-sm font-medium
                leading-6 text-[#10343A] md:text-base">

                Looking for help choosing a journal?

              </p>

            </div>

            <Link
              to="/publications/journal-support"
              className="group/btn inline-flex w-fit
              shrink-0 items-center justify-center
              gap-2 rounded-lg bg-[#0F766E]
              px-5 py-2.5 text-sm font-semibold
              !text-white transition-all duration-300
              motion-safe:hover:-translate-y-1
              hover:bg-[#115E59] hover:shadow-md"
            >

              Journal support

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

      </section>

    </div>
  );
}