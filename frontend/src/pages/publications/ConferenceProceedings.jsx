import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import {
  ArrowRight, Database, FileCheck2, Globe, Link as LinkIcon,
  Unlock, Presentation,
} from "lucide-react";

const benefits = [
  {
    icon: FileCheck2,
    title: "Peer review",
    description: "The conference editorial committee reviews submissions for relevance, scientific quality and clarity.",
  },
  {
    icon: Presentation,
    title: "Oral and poster presentations",
    description: "The committee considers accepted abstracts for talks or poster sessions where you can discuss your results with peers.",
  },
  {
    icon: Globe,
    title: "Global dissemination",
    description: "Published proceedings let researchers around the world read your findings, even if they missed the conference.",
  },
];

const services = [
  {
    icon: Database,
    title: "Indexing & Archiving",
    description: "We help organisers archive proceedings and prepare them for indexing. Scopus and Web of Science make their own decisions about coverage.",
  },
  {
    icon: LinkIcon,
    title: "DOI Assignment",
    description: "Each paper published in our proceedings receives a digital object identifier (DOI) so readers can locate and cite it.",
  },
  {
    icon: Unlock,
    title: "Open Access Options",
    description: "Open access lets readers view your work without a subscription. Check the conference publication guidelines for available options.",
  },
];

export default function ConferenceProceedingsPage() {
  return (
    <div className="bg-white text-[#0E353B]">
      {/* Hero */}
      <section className="relative isolate flex min-h-[340px] items-center justify-center overflow-hidden bg-[#062B30] px-5 py-14 text-center md:min-h-[400px]">
        <img
          src="/conference-proceeding.png"
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-[#062B30]/80" />
        <div className="mx-auto w-full max-w-5xl">
          <h1 className="text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
            Conference <span className="text-[#86E8CC]">Proceedings</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-balance leading-7 text-white/95 md:text-[17px] md:leading-8">
            Cybrix publishes accepted conference abstracts in the proceedings
            so your research reaches readers beyond the event.
          </p>
          <Link
            to="/conference/upcoming-conferences"
            className="group mt-7 inline-flex min-h-12 w-fit max-w-full items-center justify-center gap-2 rounded-lg bg-[#86E8CC] px-4 py-3 text-sm font-bold text-[#082F32] transition-colors hover:bg-white focus-visible:outline-white sm:px-6"
          >
            View Upcoming Conferences
            <ArrowRight size={17} aria-hidden="true" className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* Horizontal timeline on desktop, vertical on phones */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
        <h2 className="text-balance text-center text-3xl font-bold tracking-tight sm:text-4xl">
          From review to <span className="text-[#087568]">publication</span>
        </h2>
        <ol className="relative mt-10 grid gap-7 md:grid-cols-3 md:gap-0">
          {benefits.map(({ title, description, icon: Icon }, index) => (
            <li key={title} className="group relative flex min-w-0 gap-4 md:flex-col md:items-center md:gap-5 md:px-4 md:text-center">
              {index < benefits.length - 1 && (
                <span aria-hidden="true" className="absolute -bottom-7 left-6 top-12 w-px bg-[#B5D9D1] md:bottom-auto md:left-1/2 md:top-7 md:h-px md:w-full" />
              )}
              <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#087568] text-white ring-4 ring-white transition-colors group-hover:bg-[#0E353B] md:h-14 md:w-14">
                <Icon size={23} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#087568]">
                  Step 0{index + 1}
                </span>
                <h3 className="mt-1 text-balance text-lg font-bold leading-6">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Services */}
      <section className="bg-[#EFF8F6] px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto grid max-w-6xl gap-7 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Publication <span className="text-[#087568]">services</span>
            </h2>
            <p className="mt-4 max-w-md leading-7 text-[#365B59]">
              How can readers find, cite and access your conference paper?
            </p>
            <div className="mt-6 hidden h-32 overflow-hidden rounded-xl lg:block">
              <img src="/photo3.jpg" alt="Researchers reading together in a library" loading="lazy"
                className="h-full w-full object-cover object-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-105" />
            </div>
          </div>

          <Accordion type="single" collapsible defaultValue={services[0].title}
            className="min-w-0 self-start divide-y divide-[#C4DDD7] border-y border-[#C4DDD7]">
            {services.map(({ title, description, icon: Icon }) => (
              <AccordionItem key={title} value={title} className="border-b-0">
                <AccordionTrigger className="min-w-0 gap-3 py-5 text-left text-lg font-semibold hover:text-[#087568] hover:no-underline focus-visible:outline-offset-4 data-[state=open]:text-[#07695C]">
                  <Icon size={21} aria-hidden="true" className="shrink-0 text-[#087568] !rotate-0" />
                  <span className="min-w-0 flex-1">{title}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pl-[33px] text-base leading-7 text-slate-600">
                  {description}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
