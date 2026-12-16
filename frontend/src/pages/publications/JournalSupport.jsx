import { Link } from "react-router-dom";
import { ArrowRight, BookUp, FileText, Sparkles, Users } from "lucide-react";

const supportInfo = [
  {
    icon: Sparkles,
    title: "Check the event theme",
    description:
      "Each conference, meeting and workshop has its own scope. Read the call for abstracts to see which engineering and technology topics are eligible.",
  },
  {
    icon: FileText,
    title: "Prepare your abstract",
    description:
      "State your research question, explain your approach and summarise your main findings. Include the observations or primary data that support your conclusion.",
  },
  {
    icon: Users,
    title: "Peer review",
    description:
      "The conference editorial committee reviews abstracts and considers them for oral or poster presentation.",
  },
  {
    icon: BookUp,
    title: "Publication of abstracts",
    description:
      "Cybrix publishes accepted abstracts in the conference proceedings as an online supplement to its journals.",
  },
];

export default function JournalSupportPage() {
  return (
    <div className="bg-white text-[#0E353B]">
      {/* Hero */}
      <section className="relative isolate flex min-h-[340px] items-center justify-center overflow-hidden bg-[#062B30] px-5 py-14 text-center md:min-h-[400px]">
        <img
          src="/journal-support.png"
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-[#062B30]/75" />
        <div className="mx-auto w-full max-w-5xl">
          <h1 className="text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
            Journal Publication <span className="text-[#86E8CC]">Support</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-balance leading-7 text-white/95 md:text-[17px] md:leading-8">
            Find a journal for your manuscript or prepare an abstract for a
            Cybrix conference.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link
              to="/submit-journal"
              className="group inline-flex min-h-12 w-fit max-w-full items-center justify-center gap-2 rounded-lg bg-[#86E8CC] px-5 py-3 text-sm font-bold text-[#082F32] transition-colors hover:bg-white"
            >
              Submit a manuscript
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/publications"
              className="inline-flex min-h-12 w-fit max-w-full items-center justify-center rounded-lg border border-white/70 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#0E353B]"
            >
              Browse journals
            </Link>
          </div>
        </div>
      </section>

      {/* Conference guidance */}
      <section className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="relative pb-3 pl-3">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-2/3 w-2/3 rounded-bl-[3rem] bg-[#BDEBDD]"
          />
          <div className="aspect-[16/10] overflow-hidden rounded-xl rounded-bl-[2.5rem] relative">
            <img
              src="/photo-1543269865-cbf427effbad.jpg"
              alt="Researchers discussing their work at a table"
              loading="lazy"
              className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-105"
            />
          </div>
        </div>
        <div>
          <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#087568]">
            <span aria-hidden="true" className="h-0.5 w-9 bg-[#087568]" />
            Guidance for authors
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Abstract Submission{" "}
            <span className="text-[#087568]">Guidelines</span>
          </h2>
          <p className="mt-5 leading-7 text-slate-600">
            Cybrix conferences, meetings, summits and workshops give researchers
            a chance to present their findings and discuss them with peers.
          </p>
          <p className="mt-4 leading-7 text-slate-600">
            Choose an event that fits your research. Check its submission
            deadline, word limit and required format before preparing your
            abstract.
          </p>
          <Link
            to="/conference/upcoming-conferences"
            className="group mt-6 inline-flex w-fit max-w-full items-center justify-center gap-2 rounded-lg bg-[#087568] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#0E353B]"
          >
            View upcoming conferences
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

      {/* Author information */}
      <section className="bg-[#F0F8F6] px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-9 text-balance text-center text-3xl font-bold tracking-tight sm:text-4xl">
            From Abstract to <span className="text-[#087568]">Publication</span>
          </h2>
          <ol className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {supportInfo.map(({ icon: Icon, title, description }, index) => (
              <li
                key={title}
                className="group rounded-2xl border border-[#D5E7E2] bg-white p-6 hover:border-[#8DCDBE] hover:shadow-md motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#E3F6F0] text-[#087568] transition-colors group-hover:bg-[#087568] group-hover:text-white">
                    <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-xs font-semibold uppercase tracking-widest text-[#53756E]"
                  >
                    Step 0{index + 1}
                  </span>
                </div>
                <h3 className="text-lg font-bold leading-6">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-9 flex flex-col items-center justify-between gap-4 border-t border-[#CDE2DD] pt-6 text-center sm:flex-row sm:text-left">
            <p className="font-medium">Unsure where to submit your research?</p>
            <Link
              to="/contact-us"
              className="group inline-flex w-fit items-center gap-2 py-2 font-semibold text-[#07695C] underline-offset-4 hover:underline"
            >
              Contact our team
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
