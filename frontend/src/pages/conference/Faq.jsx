// import DOMPurify from "dompurify";
// import { useAsyncValue } from "@/compat/async";
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, } from "@/components/ui/accordion";
// import { getPageContent } from "@/services/cmsService";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import Image from "@/compat/image";
// import Link from "@/compat/link";
// import { Button } from "@/components/ui/button";
// import { ArrowRight } from "lucide-react";
// async function getFaqContent() {
//     const result = await getPageContent("conference-faq");
//     if (result.success) {
//         // Content should now be an array of FAQs
//         return result.content;
//     }
//     // Fallback content if there's an error
//     return [{ question: "Error", answer: "Could not load FAQ content. Please try again later." }];
// }
// export default function FaqPage() {
//     const faqs = useAsyncValue(getFaqContent, []);
//     const isFaqArray = Array.isArray(faqs);
//     return (<div className="bg-secondary/30">
//         <section className="inner-hero relative w-full flex items-center justify-center p-4">
//             <Image src="/photo-1516321497487-e288fb19713f.jpg" alt="Support" data-ai-hint="questions support" fill className="object-cover"/>
//             <div className="absolute inset-0 bg-black/50 z-10"/>
//             <Card className="relative z-20 w-full max-w-3xl bg-background/80 backdrop-blur-sm text-center">
//                 <CardContent className="p-8 md:p-12">
//                     <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight xl:text-6xl mt-2">
//                         Frequently Asked Questions
//                     </h1>
//                     <p className="mt-6 max-w-xl mx-auto text-lg text-foreground/80 md:text-xl">
//                         Find answers to common questions about our conferences, submissions, and publications.
//                     </p>
//                 </CardContent>
//             </Card>
//         </section>

//         <section className="w-full py-16 md:py-24 bg-background">
//             <div className="container mx-auto px-4 md:px-6">
//                 <div className="grid md:grid-cols-2 gap-12 items-center">
//                     <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl transform transition-transform duration-500 hover:scale-105">
//                          <Image src="/photo-1556742502-ec7c0e9f34b1.jpg" alt="Contact support" data-ai-hint="customer support" fill className="object-cover"/>
//                     </div>
//                     <div className="space-y-6">
//                          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-semibold text-primary">Need More Help?</div>
//                         <h2 className="text-3xl font-bold tracking-tighter">Can't Find Your Answer?</h2>
//                         <p className="text-muted-foreground text-justify">
//                             We've compiled a list of the most common questions we receive. If you can't find what you're looking for in the list below, please don't hesitate to reach out to our support team. We're here to assist you with any questions you may have about our services, submission process, or upcoming events.
//                         </p>
//                          <Button asChild>
//                             <Link href="/contact-us">
//                                 Contact Us <ArrowRight className="ml-2 h-5 w-5"/>
//                             </Link>
//                         </Button>
//                     </div>
//                 </div>
//             </div>
//         </section>

//       <section className="w-full pb-16 md:pb-24">
//         <div className="container mx-auto px-4">
//           <Card className="max-w-4xl mx-auto shadow-lg border-primary/10">
//               <CardHeader className="text-center">
//                   <CardTitle className="text-3xl">Common Questions</CardTitle>
//               </CardHeader>
//               <CardContent className="p-6 md:p-8">
//                 {isFaqArray && faqs.length > 0 ? (<Accordion type="single" collapsible className="w-full">
//                       {faqs.map((faq, index) => (<AccordionItem key={index} value={`item-${index}`}>
//                           <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
//                           <AccordionContent>
//                             <div className="prose prose-sm max-w-none text-muted-foreground" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(faq.answer) }}/>
//                           </AccordionContent>
//                         </AccordionItem>))}
//                   </Accordion>) : (<p className="text-muted-foreground text-center">No frequently asked questions have been added yet.</p>)}
//               </CardContent>
//           </Card>
//         </div>
//       </section>
//     </div>);
// }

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
          <h1 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Frequently Asked <span className="text-[#86E8CC]">Questions</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-balance leading-7 text-white/95 md:text-lg">
            Find answers about Cybrix conferences, paper submissions and publications.
          </p>

          <div role="search" className="relative mx-auto mt-7 max-w-xl">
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
              className="h-14 w-full rounded-xl bg-white py-3.5 pl-12 pr-12 text-base text-[#0E353B] shadow-sm placeholder:text-slate-500 focus:outline-none focus:ring-4 focus:ring-[#86E8CC]/60"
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
        </div>
      </section>

      {/* Questions from the CMS */}
      <section id="faq-results" aria-labelledby="faq-heading" className="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
        <h2 id="faq-heading" className="mb-7 text-center text-3xl font-bold tracking-tight md:text-4xl">
          Common <span className="text-[#087568]">Questions</span>
        </h2>
        <p role="status" className="text-center text-sm text-slate-600 empty:hidden">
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
            className="mt-5 space-y-3"
          >
            {matches.map(({ id, question, html }) => (
              <AccordionItem
                key={id}
                value={id}
                className="rounded-xl border border-[#D9E9E6] bg-white transition-colors hover:border-[#81C5B6] data-[state=open]:border-[#9ED5C9] data-[state=open]:bg-[#F4FBF9]"
              >
                <AccordionTrigger className="min-w-0 gap-4 rounded-xl px-4 py-5 text-left text-base font-semibold leading-6 hover:text-[#087568] hover:no-underline focus-visible:outline-offset-2 data-[state=open]:text-[#07695C] sm:px-6 [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-[#087568]">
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
      </section>

      {/* Support */}
      <section className="bg-[#EFF9F6] px-5 py-10 text-center sm:px-8 md:py-14">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Still have a question?</h2>
        <p className="mx-auto mt-3 max-w-lg text-balance leading-7 text-slate-600">
          Tell us which conference or submission you’re asking about so our team can help.
        </p>
        <Link
          to="/contact-us"
          className="group mt-6 inline-flex w-fit max-w-full items-center justify-center gap-3 rounded-lg bg-[#087568] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0E353B]"
        >
          Contact us
          <ArrowRight size={17} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
        </Link>
      </section>
    </div>
  );
}

