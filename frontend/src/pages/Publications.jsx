import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LayoutGrid, List, ArrowRight, BookOpen, Pause, Play, Search, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { getJournals } from "@/services/journalService";
import { useToast } from "@/hooks/use-toast";

const photos = [
  "/photo-1456513080510-7bf3a84b82f8.jpg",
  "/photo-1507842217343-583bb7270b66.jpg",
];

function filterJournals(journals, filter, order) {
  const terms = filter.trim().toLowerCase().split(/\s+/);
  const matches = journals.filter((journal) => {
    const text = [journal.journalName, journal.description].join(" ").toLowerCase();
    return terms.every((term) => text.includes(term));
  });
  if (order === "default") return matches;
  const direction = order === "az" ? 1 : -1;
  const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });
  return matches.sort((a, b) =>
    direction * collator.compare(a.journalName || "", b.journalName || "")
  );
}

function handleCoverError(event) {
  const image = event.currentTarget;
  if (image.getAttribute("src") !== "/image-unavailable.svg") {
    image.src = "/image-unavailable.svg";
  }
}

export default function PublicationsPage() {
  const { toast } = useToast();
  const search = useRef(null);
  const [journals, setJournals] = useState([]);
  const [filter, setFilter] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState("loading");
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setSlide((current) => 1 - current), 6000);
    return () => clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    let active = true;
    async function loadJournals() {
      setStatus("loading");
      try {
        const data = await getJournals();
        if (!active) return;
        if (!Array.isArray(data)) throw new Error("Invalid journal response");
        setJournals(data.filter(Boolean));
        setStatus("ready");
      } catch (error) {
        if (!active) return;
        setStatus("error");
        toast({ title: "Could not load journals", description: "Please try again.", variant: "destructive" });
        console.error("Failed to fetch journals", error);
      }
    }
    loadJournals();
    return () => { active = false; };
  }, [attempt, toast]);

  const [order, setOrder] = useState("default");
  const [listView, setListView] = useState(false);
  const results = filterJournals(journals, filter, order);
  function clearSearch() {
    setFilter("");
    search.current?.focus();
  }

  return (
    <div className="bg-white text-[#0E353B]">
      {/* Hero */}
      <section className="relative isolate flex min-h-[320px] items-center justify-center overflow-hidden bg-[#062B30] px-5 py-16 text-center md:min-h-[380px]">
        {photos.map((src, index) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`absolute inset-0 -z-20 h-full w-full object-cover motion-safe:transition-opacity motion-safe:duration-1000 ${index === 0 || slide === index ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 -z-10 bg-[#062B30]/75" />
        <div className="mx-auto max-w-4xl">
          <h1 className="text-balance text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Our <span className="text-[#86E8CC]">Publications</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-balance leading-7 text-white/95 md:text-[17px] md:leading-8">
            Explore our collection of peer-reviewed journals and find research in your field.
          </p>
        </div>
        <button
          type="button"
          aria-label={paused ? "Play background slideshow" : "Pause background slideshow"}
          onClick={() => setPaused((value) => !value)}
          className="absolute bottom-3 right-4 grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-[#062B30]/60 text-white hover:bg-[#062B30]"
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </section>

      {/* Journal directory */}
      <section aria-labelledby="journal-heading" className="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-14">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 id="journal-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Journal <span className="text-[#087568]">Directory</span>
            </h2>
            <p role="status" className="mt-2 text-sm text-slate-600">
              {status === "loading" ? "Loading journals…"
                : status === "error" ? "The directory is currently unavailable."
                : filter.trim() ? `Showing ${results.length} of ${journals.length} journals`
                : `${journals.length} ${journals.length === 1 ? "journal" : "journals"} available`}
            </p>
          </div>
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#EFF8F5] p-3 xl:w-[680px]">
            <div role="search" className="relative w-full sm:w-auto sm:min-w-0 sm:flex-1">
              <Search aria-hidden="true" size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#087568]" />
              <input
                ref={search}
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                aria-label="Search journals by title or description"
                aria-controls="journal-results"
                placeholder="Search by title or topic"
                inputMode="search"
                className="h-12 w-full rounded-xl border border-[#BFD7D2] bg-white pl-11 pr-11 text-base placeholder:text-slate-500 focus:border-[#087568] focus:outline-none focus:ring-4 focus:ring-[#087568]/15"
              />
              {filter && (
                <button type="button" onClick={clearSearch} aria-label="Clear search" className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-lg text-slate-600 hover:bg-[#E3F6F0]">
                  <X size={17} />
                </button>
              )}
            </div>
            <select
              aria-label="Sort journals"
              value={order}
              onChange={(event) => setOrder(event.target.value)}
              className="h-12 min-w-0 flex-1 rounded-xl border border-[#BFD7D2] bg-white px-3 text-sm font-medium text-[#0E353B] sm:flex-none"
            >
              <option value="default">Default order</option>
              <option value="az">Title A–Z</option>
              <option value="za">Title Z–A</option>
            </select>
            <div role="group" aria-label="Journal layout" className="flex rounded-xl border border-[#BFD7D2] bg-white p-px">
              {[LayoutGrid, List].map((Icon, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={index === 0 ? "Grid view" : "List view"}
                  aria-pressed={listView === (index === 1)}
                  onClick={() => setListView(index === 1)}
                  className="grid h-11 w-11 place-items-center rounded-[10px] text-[#426662] transition-colors hover:bg-[#E3F6F0] aria-pressed:bg-[#087568] aria-pressed:text-white"
                >
                  <Icon size={18} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div id="journal-results" aria-busy={status === "loading"} className="mt-7">
          {status === "loading" ? (
            <div aria-hidden="true" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((id) => (
                <div key={id} className="h-80 rounded-2xl bg-[#EFF7F5] motion-safe:animate-pulse" />
              ))}
            </div>
          ) : status === "error" ? (
            <div className="py-12 text-center">
              <button type="button" onClick={() => setAttempt((n) => n + 1)} className="rounded-lg bg-[#087568] px-5 py-3 font-semibold text-white hover:bg-[#0E353B]">
                Try again
              </button>
            </div>
          ) : results.length === 0 ? (
            <div className="rounded-2xl bg-[#F3FAF8] px-4 py-12 text-center">
              <BookOpen className="mx-auto mb-4 text-[#087568]" aria-hidden="true" />
              <p className="font-semibold">{journals.length ? "No journals match your search." : "No journals are available yet."}</p>
              {journals.length > 0 && (
                <button type="button" onClick={clearSearch} className="mt-3 py-2 text-[#087568] underline underline-offset-4">Show all journals</button>
              )}
            </div>
          ) : (
            <div className={listView ? "grid gap-4" : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
              {results.map((journal) => {
                const title = journal.journalName || "Untitled journal";
                const cover = journal.imageSrc || "/image-unavailable.svg";
                const description = journal.description || "No description has been added yet.";
                return (
                  <article key={journal.id ?? journal._id ?? title} className={`group flex min-w-0 ${listView ? "flex-row items-center p-3 sm:p-4" : "flex-col"} overflow-hidden rounded-2xl border border-[#D9E8E5] bg-white hover:border-[#90CFC1] hover:shadow-lg motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1`}>
                    <div className={`flex shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-[#F3F9F8] to-[#E1EFEC] ${listView ? "h-28 w-20 rounded-lg p-1 sm:h-40 sm:w-36 sm:p-3" : "h-48 p-4 sm:h-52"}`}>
                      <img src={cover} alt="" loading="lazy" onError={handleCoverError} className="h-full w-full object-contain drop-shadow-md motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                    </div>
                    <div className={`flex min-w-0 flex-1 flex-col ${listView ? "pl-3 sm:pl-6" : "p-5"}`}>
                      <h3 className="text-base font-bold leading-6 sm:text-lg [overflow-wrap:anywhere]">{title}</h3>
                      <p className="mb-4 mt-2 line-clamp-3 text-sm leading-6 text-slate-600 [overflow-wrap:anywhere]">{description}</p>
                      <Dialog>
                        <DialogTrigger asChild>
                          <button type="button" aria-label={`Explore ${title}`} className="mt-auto inline-flex min-h-11 w-fit max-w-full items-center gap-2 rounded-lg text-sm font-bold text-[#087568] underline-offset-4 hover:underline">
                            View details <ArrowRight size={16} aria-hidden="true" className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                          </button>
                        </DialogTrigger>
                        <DialogContent className="max-h-[85dvh] w-[92vw] max-w-xl grid-cols-1 overflow-y-auto rounded-2xl p-6 text-[#0E353B]">
                          <img src={cover} alt="" onError={handleCoverError} className="mx-auto h-44 max-w-full object-contain" />
                          <DialogTitle className="text-xl leading-7 [overflow-wrap:anywhere]">{title}</DialogTitle>
                          <DialogDescription className="whitespace-pre-line leading-6 text-slate-600 [overflow-wrap:anywhere]">{description}</DialogDescription>
                          <Link to="/publications/digital-library" className="inline-flex w-fit items-center gap-2 py-2 font-semibold text-[#087568] hover:underline">
                            Open Digital Library <ArrowRight size={16} aria-hidden="true" />
                          </Link>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#DCEAE7] pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-600">Looking for help choosing a journal?</p>
          <Link to="/publications/journal-support" className="inline-flex items-center gap-2 text-sm font-semibold text-[#087568] hover:underline">
            Journal support <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
