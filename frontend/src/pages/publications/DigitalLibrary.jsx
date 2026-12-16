import React, { useEffect, useState } from "react";
import { BookOpen, ChevronDown, Search } from "lucide-react";
import Image from "@/compat/image";
import { getJournals } from "@/services/journalService";

const batch = 8;
const title = (journal) => journal.journalName?.trim() || "Untitled journal";

export default function DigitalLibraryPage() {
  const [journals, setJournals] = useState([]);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);
  const [filter, setFilter] = useState("");
  const [order, setOrder] = useState("default");
  const [limit, setLimit] = useState(batch);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const data = await getJournals();
        if (!active) return;
        if (!Array.isArray(data)) throw new Error("Unexpected journal data");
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
    return () => { active = false; };
  }, [attempt]);

  function search(value) {
    setFilter(value);
    setLimit(batch);
  }

  const query = filter.trim().toLowerCase();
  const results = journals.filter(journal =>
    [title(journal), journal.description].some(value =>
      String(value ?? "").toLowerCase().includes(query)
    )
  );
  if (order !== "default") {
    results.sort((a, b) => title(a).localeCompare(title(b), "en", {
      numeric: true, sensitivity: "base"
    }) * (order === "az" ? 1 : -1));
  }

  return (
    <div className="bg-white text-[#0E353B]">
      <section className="relative isolate grid min-h-[280px] place-items-center overflow-hidden bg-[#0E353B] px-5 py-16 text-center md:min-h-[340px]">
        <Image src="/photo-1481627834876-b7833e8f5570.jpg" alt="" priority fill
          className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#062B30]/70" />
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Digital <span className="text-[#98F0D5]">Library</span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-white sm:text-[">
            Browse Cybrix journals and find publications in your field.
          </p>
        </div>
      </section>

      <section aria-labelledby="collection" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-16">
        <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 id="collection" className="text-2xl font-bold tracking-tight sm:text-3xl">Journal collection</h2>
            <p role="status" className="mt-1 text-sm text-slate-600">
              {status === "loading" ? "Loading journals…" : status === "error" ? "Library unavailable" :
                results.length ? `Showing ${Math.min(limit, results.length)} of ${results.length} journal${results.length === 1 ? "" : "s"}` : "No journals found"}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:w-[55%]">
            <label className="relative min-w-0 flex-1">
              <Search aria-hidden="true" size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087568]" />
              <input type="search" aria-label="Search by title or keyword" placeholder="Search by title or keyword"
                value={filter} onChange={e => search(e.target.value)}
                className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-11 pr-3 text-base outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100" />
            </label>
            <select aria-label="Sort journals" value={order}
              onChange={e => { setOrder(e.target.value); setLimit(batch); }}
              className="h-12 self-start rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium focus-visible:outline-teal-700">
              <option value="default">Default order</option>
              <option value="az">Title A–Z</option>
              <option value="za">Title Z–A</option>
            </select>
          </div>
        </div>

        {status === "loading" ? (
          <div aria-hidden="true" className="mt-7 grid gap-6 sm:grid-cols-2">
            {[1, 2, 3, 4].map(i => <div key={i} className="h-52 rounded-2xl bg-[#EFF7F5] motion-safe:animate-pulse" />)}
          </div>
        ) : status === "error" ? (
          <div role="alert" className="py-16 text-center">
            <p>We couldn’t load the journal collection.</p>
            <button type="button" onClick={() => { setStatus("loading"); setAttempt(n => n + 1); }}
              className="mt-4 rounded-lg bg-[#087568] px-5 py-3 font-semibold text-white hover:bg-[#0E353B]">Try again</button>
          </div>
        ) : !results.length ? (
          <div className="py-16 text-center">
            <BookOpen aria-hidden="true" className="mx-auto mb-4 text-teal-700" size={32} />
            {journals.length ? (
              <>
                <p>Try a different title or a broader keyword.</p>
                <button type="button" onClick={() => search("")} className="mt-3 p-2 font-semibold text-teal-700 underline underline-offset-4">Clear search</button>
              </>
            ) : <p>No journals have been added yet.</p>}
          </div>
        ) : (
          <>
            <ul className="mt-7 grid items-start gap-5 lg:grid-cols-2">
              {results.slice(0, limit).map((journal, index) => (
                <li key={journal.id || journal._id || title(journal) + index}
                  className="group grid min-w-0 grid-cols-[5rem_minmax(0,1fr)] gap-4 rounded-2xl border border-[#DCEAE6] p-4 transition-shadow hover:shadow-md sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6 sm:p-6">
                  <div className="relative grid aspect-[3/4] place-items-center overflow-hidden rounded-lg bg-[#EDF6F3]">
                    {journal.imageSrc ? (
                      <Image src={journal.imageSrc} alt="" fill className="object-contain p-2 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                    ) : <BookOpen aria-hidden="true" className="text-teal-700" />}
                  </div>
                  <div className="flex min-w-0 flex-col [overflow-wrap:anywhere]">
                    <h3 className="font-serif text-lg font-bold leading-snug sm:text-xl">{title(journal)}</h3>
                    {journal.description ? (
                      <details name="journal-description" className="mt-2 [&[open]_.preview]:hidden [&[open]_.expanded]:inline [&[open]_svg]:rotate-180">
                        <summary className="cursor-pointer list-none rounded focus-visible:outline-teal-700 [&::-webkit-details-marker]:hidden">
                          <span className="line-clamp-3 text-sm leading-6 text-slate-600 preview">{journal.description}</span>
                          <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#087568] hover:underline">
                            <span className="group-open/details:hidden">Journal details</span>
                            <span className="hidden expanded">Hide details</span>
                            <ChevronDown aria-hidden="true" size={16} />
                          </span>
                        </summary>
                        <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">{journal.description}</p>
                      </details>
                    ) : <p className="mt-2 text-sm text-slate-500">Description unavailable.</p>}
                  </div>
                </li>
              ))}
            </ul>
            {results.length > limit && (
              <div className="mt-10 text-center">
                <button type="button" onClick={() => setLimit(n => n + batch)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#087568] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#0E353B]">
                  Load more journals <ChevronDown size={18} aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
