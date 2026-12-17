import React, { useEffect, useState } from "react";
import { ArrowRight, Calendar, MapPin, Search } from "lucide-react";
import Image from "@/compat/image";
import Link from "@/compat/link";
import { getConferences } from "@/services/conferenceService";
import ConferenceSidebarForm from "@/components/forms/conference-sidebar-form";
import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,
} from "@/components/ui/carousel";
import upcomingHero from "../../../public/upcoming-conferences-hero.png";
const publishers = [
  "Nova Science Publishers", "Elsevier", "Frontiers", "Springer",
  "Taylor & Francis", "IEEE", "Emerald Publishing", "IOP Publishing",
];
const day = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" });
const control = "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium enabled:hover:border-teal-600 disabled:opacity-40 focus-visible:outline-teal-700";

export default function UpcomingConferencesPage() {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(5);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const data = await getConferences();
        const today = day.format(new Date());
        const upcoming = data.filter(event => {
          if (!event?.dateObject) return false;
          const date = new Date(event.dateObject);
          return Number.isFinite(date.getTime()) && day.format(date) >= today;
        }).sort((a, b) => new Date(a.dateObject) - new Date(b.dateObject));
        if (active) {
          setEvents(upcoming);
          setStatus("ready");
        }
      } catch (error) {
        console.error("Could not load conferences", error);
        if (active) setStatus("error");
      }
    }
    load();
    return () => { active = false; };
  }, [attempt]);

  function filter(value) {
    setSearch(value);
    setPage(1);
  }
  const results = events.filter(e =>
    [e.title, e.shortTitle, e.location].join(" ").toLowerCase().includes(search.trim().toLowerCase())
  );
  const pages = Math.ceil(results.length / size);
  const start = (page - 1) * size;

  return (
    <div className="bg-white text-[#0E353B]">
      <section className="relative isolate grid min-h-[310px] place-items-center overflow-hidden bg-[#0E353B] px-5 py-16 text-center md:min-h-[370px]">
        <Image src={upcomingHero} priority fill alt="" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#062B30]/70" />
        <div>
          <h1 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-5xl">
            Upcoming <span className="text-[#98F0D5]">Conferences</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-white sm:text-[17px]">
            Find international conferences in your field and explore dates, locations and event details.
          </p>
        </div>
      </section>

      {events.length > 0 && (
        <section aria-labelledby="coming-next" className="border-b border-[#DEECE8] bg-[#F3F9F7]">
          <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8 sm:py-10">
            <Carousel opts={{ align: "start" }} aria-label="Upcoming conferences">
              <div className="relative mb-4 flex min-h-10 items-center justify-between gap-3">
                <h2 id="coming-next" className="flex items-center gap-3 text-xl font-bold tracking-tight sm:text-2xl">
                  <span aria-hidden="true" className="h-6 w-1 rounded-full bg-[#087568]" />
                  Coming up next
                </h2>
                {events.length > 1 && (
                  <div className="relative h-10 w-[88px] shrink-0">
                    <CarouselPrevious className="left-0 h-10 w-10 border-teal-200 bg-white text-teal-800 hover:bg-teal-700 hover:text-white" />
                    <CarouselNext className="right-0 h-10 w-10 border-teal-200 bg-white text-teal-800 hover:bg-teal-700 hover:text-white" />
                  </div>
                )}
              </div>
              <CarouselContent>
                {events.slice(0, 6).map(e => {
                  const [year, month, date] = day.format(new Date(e.dateObject)).split("-");
                  const monthName = new Date(Date.UTC(+year, +month - 1, 1))
                    .toLocaleString("en", { month: "short", timeZone: "UTC" });
                  return (
                    <CarouselItem key={e.id} className="basis-full">
                      <Link
                        href={`/conference/${e.id}`}
                        className="group grid h-full grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-5 rounded-2xl border border-[#D4E7E2] bg-white p-5 transition-colors hover:border-teal-500 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-700 sm:gap-x-7 sm:p-7 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:px-9"
                      >
                        <div aria-hidden="true" className="w-16 self-start overflow-hidden rounded-xl bg-[#E5F6F0] text-center sm:w-24 sm:self-center">
                          <div className="bg-[#087568] py-1.5 text-xs font-bold uppercase tracking-widest text-white sm:text-sm">{monthName}</div>
                          <div className="py-2 text-3xl font-bold leading-none tabular-nums sm:py-3 sm:text-4xl">{date}</div>
                        </div>
                        <div className="min-w-0 [overflow-wrap:anywhere] sm:border-l sm:border-[#DCEAE5] sm:pl-7">
                          <h3 className="max-w-3xl text-base font-bold leading-snug tracking-tight transition-colors group-hover:text-[#087568] sm:text-xl lg:text-2xl">
                            {e.title}
                          </h3>
                          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
                            <span className="flex items-center gap-2">
                              <Calendar size={16} aria-hidden="true" className="shrink-0 text-[#087568]" />
                              {e.date || day.format(new Date(e.dateObject))}
                            </span>
                            <span className="flex items-center gap-2">
                              <MapPin size={16} aria-hidden="true" className="shrink-0 text-[#087568]" />
                              {e.location || "Location to be announced"}
                            </span>
                          </div>
                        </div>
                        <span className="col-span-2 inline-flex w-fit items-center gap-3 justify-self-start rounded-lg bg-[#087568] px-5 py-3 text-sm font-semibold text-white transition-colors group-hover:bg-[#0E353B] sm:col-span-1 sm:col-start-2 sm:ml-7 lg:col-start-3 lg:ml-0">
                          View details
                          <ArrowRight size={17} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                        </span>
                      </Link>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
            </Carousel>
          </div>
        </section>
      )}

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-16">
        <section id="schedule" className="min-w-0 scroll-mt-32">
          <h2 className="text-3xl font-bold tracking-tight">Conference calendar</h2>
          <label className="relative mt-6 block">
            <Search size={19} aria-hidden="true" className="absolute left-4 top-4 text-teal-700" />
            <input type="search" placeholder="Search by title or location" aria-label="Search by title or location"
              value={search} onChange={e => filter(e.target.value)}
              className="h-[52px] w-full rounded-xl border border-slate-300 bg-white pl-11 pr-4 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100" />
          </label>

          {status === "loading" ? (
            <div role="status" className="mt-6 space-y-4">
              <span className="sr-only">Loading conferences</span>
              {[1,2,3].map(i => <div key={i} className="h-32 rounded-xl bg-slate-100 motion-safe:animate-pulse" />)}
            </div>
          ) : status === "error" ? (
            <div role="alert" className="py-10 text-center">
              <p className="mb-4">We couldn’t load the conference calendar.</p>
              <button className={control} onClick={() => { setStatus("loading"); setAttempt(n => n + 1); }}>Try again</button>
            </div>
          ) : results.length === 0 ? (
            <div role="status" className="py-12 text-center">
              {events.length ? <><p>No conferences match your search.</p>
                <button onClick={() => filter("")} className="mt-3 font-semibold text-teal-700 underline">Clear search</button></>
                : "No upcoming conferences are listed yet. Please check back later."}
            </div>
          ) : (
            <>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
                <span role="status">Showing {start + 1}–{Math.min(start + size, results.length)} of {results.length}</span>
                <label>Per page
                  <select className={control + " ml-2"} value={size} onChange={e => { setSize(Number(e.target.value)); setPage(1); }}>
                    {[5,10,20,30].map(n => <option key={n}>{n}</option>)}
                  </select>
                </label>
              </div>
              <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                {results.slice(start, start + size).map(e => (
                  <li key={e.id}>
                    <Link href={`/conference/${e.id}`} className="group flex items-start gap-3 py-6 transition-colors hover:bg-[#F7FBFA] focus-visible:outline-teal-700 sm:items-center sm:gap-6">
                      <Image src={e.imageSrc || "/image-unavailable.svg"} alt="" className="h-14 w-14 shrink-0 rounded-lg border border-slate-100 bg-white object-contain p-1 sm:h-24 sm:w-24" />
                      <div className="min-w-0 [overflow-wrap:anywhere]">
                        <h3 className="font-bold leading-6 group-hover:text-[#087568] sm:text-lg">{e.title}</h3>
                        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
                          <span className="flex items-center gap-2"><Calendar size={16} aria-hidden="true" className="shrink-0 text-teal-700" />{e.date}</span>
                          <span className="flex items-center gap-2"><MapPin size={16} aria-hidden="true" className="shrink-0 text-teal-700" />{e.location || "Location to be announced"}</span>
                        </div>
                        <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#087568]">View details <ArrowRight size={16} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" /></span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              {pages > 1 && (
                <nav aria-label="Conference pages" className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm">
                  <button className={control} disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
                  Page {page} of {pages}
                  <button className={control} disabled={page === pages} onClick={() => setPage(page + 1)}>Next</button>
                </nav>
              )}
            </>
          )}
        </section>

        <aside className="min-w-0 space-y-6">
          <div className="rounded-2xl border border-[#DCEAE6] p-5">
            <h2 className="mb-4 text-xl font-bold">Academic publishers</h2>
            <div className="grid grid-cols-2 gap-3">
              {publishers.map((name, i) => (
                <Image key={name} src={`/photo (${i + 1}).png`} alt={name} className="h-16 w-full rounded-lg border border-slate-100 object-contain p-2" />
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-[#0E353B] p-6 text-white">
            <h2 className="text-xl font-bold">Life Science Conferences</h2>
            <a href="#schedule" onClick={() => filter("life science")} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#98F0D5] hover:underline">
              Search the calendar <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <ConferenceSidebarForm />
        </aside>
      </div>
    </div>
  );
}
