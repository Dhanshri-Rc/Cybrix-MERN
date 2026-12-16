import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search, X } from "lucide-react";
import DOMPurify from "dompurify";
import { useAsyncValue } from "@/compat/async";
import { getPageContent } from "@/services/cmsService";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

async function getFaqContent() {
  try {
    const result = await getPageContent("conference-faq");
    if (!result?.success || !Array.isArray(result.content)) return null;

    return result.content
      .filter((faq) => typeof faq?.question === "string" && faq.question.trim()
        && typeof faq.answer === "string" && faq.answer.trim())
      .map(({ question, answer }, index) => {
        const html = DOMPurify.sanitize(answer);
        const template = document.createElement("template");
        template.innerHTML = html;
        return {
          id: "faq-" + index,
          question,
          html,
          searchText: (question + " " + template.content.textContent).toLowerCase(),
        };
      });
  } catch {
    return null;
  }
}

export default function FaqPage() {
  const faqs = useAsyncValue(getFaqContent, undefined);
  const searchInput = useRef(null);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState("");
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = (faqs ?? []).filter((faq) =>
    terms.every((term) => faq.searchText.includes(term))
  );

  function updateQuery(value) {
    setQuery(value);
    setExpanded("");
  }

  return (
    <div className="bg-white text-[#0E353B]">
      {/* Conference hero */}
      <section className="relative isolate flex min-h-[320px] items-center justify-center overflow-hidden bg-[#062B30] px-5 py-14 text-center md:min-h-[380px]">
        <img
          src="/photo-1516321497487-e288fb19713f.jpg"
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-[#062B30]/75" />
        <div className="mx-auto w-full max-w-5xl">
          <h1 className="text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
            Frequently Asked <span className="text-[#86E8CC]">Questions</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-balance leading-7 text-white/95 md:text-[17px]">
            Find answers about Cybrix conferences, paper submissions and publications.
          </p>
        </div>
      </section>


      <div className="mx-auto grid max-w-7xl items-start gap-9 px-5 py-10 sm:px-8 md:py-14 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-12 lg:py-16">
        <section aria-labelledby="faq-heading" className="min-w-0">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 id="faq-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
              Common <span className="text-[#087568]">Questions</span>
            </h2>
            {faqs?.length > 0 && (
              <div role="search" className="relative w-full sm:w-64">
                <Search size={20} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#087568]" />
                <input
                  ref={searchInput}
                  aria-label="Search conference questions and answers"
                  aria-controls="faq-results"
                  type="text"
                  inputMode="search"
                  placeholder="Search the FAQs"
                  value={query}
                  onChange={(event) => updateQuery(event.target.value)}
                  className="h-12 w-full rounded-lg border border-[#BCD8D2] bg-white py-2 pl-12 pr-12 text-base text-[#0E353B] shadow-sm placeholder:text-slate-500 focus:outline-none focus:ring-4 focus:ring-[#087568]/30"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      searchInput.current?.focus();
                      updateQuery("");
                    }}
                    className="absolute right-1 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-lg text-slate-600 hover:bg-[#E3F6F0]"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                )}
              </div>
            )}
          </div>
          <div id="faq-results">
            <p role="status" className="mt-5 text-sm text-slate-600 empty:hidden">
              {faqs === undefined ? "Loading questions…"
                : faqs === null ? "We couldn't load the questions. Please try again."
                : !faqs.length ? "No questions have been published yet."
                : !matches.length ? "No matches found. Try a shorter search or clear the search field."
                : query.trim() ? matches.length + (matches.length === 1 ? " result" : " results")
                : ""}
            </p>
    
            {faqs === null && (
              <button type="button" onClick={() => window.location.reload()}
                className="mx-auto mt-4 block rounded-lg bg-[#087568] px-5 py-3 font-semibold text-white hover:bg-[#0E353B]">
                Try again
              </button>
            )}
    
            {matches.length > 0 && (
              <Accordion
                type="single"
                collapsible
                value={expanded}
                onValueChange={setExpanded}
                className="mt-6 space-y-3"
              >
                {matches.map(({ id, question, html }) => (
                  <AccordionItem
                    key={id}
                    value={id}
                    className="rounded-xl border border-[#D9E9E6] bg-white transition-colors hover:border-[#81C5B6] data-[state=open]:border-[#87C8BC] data-[state=open]:bg-[#F4FBF9]"
                  >
                    <AccordionTrigger className="min-w-0 gap-4 rounded-xl px-4 py-4 text-left sm:py-5 text-base font-semibold leading-6 hover:text-[#087568] hover:no-underline focus-visible:outline-offset-2 data-[state=open]:text-[#07695C] sm:px-6 [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-[#087568]">
                      <span className="min-w-0 [overflow-wrap:anywhere]">{question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-5 sm:px-6">
                      <div
                        className="prose max-w-none overflow-x-auto border-t border-[#D9E9E6] pt-4 text-base leading-7 text-slate-600 [overflow-wrap:anywhere] [&_a]:text-[#07695C] [&_a]:underline [&_img]:max-w-full [&_ol]:list-decimal [&_ol]:pl-5 [&_p+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5"
                        dangerouslySetInnerHTML={{ __html: html }}
                      />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}
          </div>
        </section>

        <aside className="rounded-2xl border border-[#CEE9E1] bg-[#EFF9F6] p-6 lg:sticky lg:top-32 lg:p-7">
          <h2 className="text-2xl font-bold tracking-tight">Still have a question?</h2>
          <p className="mt-3 leading-7 text-[#365B59]">
            Include the conference name and your paper ID, if you have one,
            so our team can find your submission.
          </p>
          <Link
            to="/contact-us"
            className="group mt-5 inline-flex w-fit max-w-full items-center gap-3 rounded-lg bg-[#087568] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0E353B]"
          >
            Contact us
            <ArrowRight size={17} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
          <nav aria-label="Conference links" className="mt-6 space-y-4 border-t border-[#BFDCD4] pt-5">
            <Link to="/conference/upcoming-conferences" className="flex items-center justify-between gap-2 text-sm font-semibold text-[#076459] hover:underline">
              Upcoming conferences <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/publications/conference-proceedings" className="flex items-center justify-between gap-2 text-sm font-semibold text-[#076459] hover:underline">
              Conference proceedings <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </nav>
        </aside>
      </div>
    </div>
  );
}
