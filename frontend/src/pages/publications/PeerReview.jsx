import { FileUp, Search, UserCheck, MessageSquare, CheckCircle } from "lucide-react";
import React from "react";
const reviewSteps = [
    {
        icon: FileUp,
        title: "Manuscript Submission",
        description: "Authors submit their complete research manuscript through our online portal for initial consideration."
    },
    {
        icon: Search,
        title: "Initial Editorial Screening",
        description: "Our in-house editors conduct a thorough check for scope, originality, plagiarism, and formatting compliance."
    },
    {
        icon: UserCheck,
        title: "Peer Reviewer Assignment",
        description: "The manuscript is assigned to qualified, independent experts in the relevant field for a detailed evaluation."
    },
    {
        icon: MessageSquare,
        title: "Constructive Feedback & Revisions",
        description: "Authors receive anonymized, constructive feedback from reviewers and are invited to make necessary revisions."
    },
    {
        icon: CheckCircle,
        title: "Final Decision & Publication",
        description: "The revised manuscript is reassessed, and upon final approval, it proceeds to the publication stage."
    }
];

export default function PeerReviewPage() {
  return (
    <div className="bg-white text-[#0E353B]">
      <section className="relative isolate flex min-h-[330px] items-center justify-center overflow-hidden bg-[#062B30] px-5 py-16 text-center md:min-h-[390px]">
        <img
          src="/peer-review.png"
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#062B30]/75" />
        <div className="max-w-5xl">
          <h1 className="text-balance text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
            Upholding <span className="text-[#98F0D5]">Academic Integrity</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-7 text-white sm:text-[17px]">
            Follow your manuscript through editorial screening, independent review
            and revisions to the final publication decision.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 py-12 sm:px-8 md:py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-20">
        <section aria-labelledby="philosophy" className="grid gap-6 md:grid-cols-2 md:items-center lg:grid-cols-1">
          <div>
            <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#087568]">
              <span className="h-0.5 w-8 bg-[#087568]" /> Our philosophy
            </p>
            <h2 id="philosophy" className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              A Foundation of Trust &amp; Quality
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              At Cybrix, independent experts assess the originality, scientific
              merit and significance of each manuscript sent for review.
            </p>
            <p className="mt-3 leading-7 text-slate-600">
              Their feedback helps authors clarify their methods, address gaps
              in the evidence and explain why their findings matter.
            </p>
          </div>
          <div className="group overflow-hidden rounded-2xl md:h-full lg:h-auto">
            <img
              src="/photo-1517048676732-d65bc937f952.jpg"
              alt="Colleagues reviewing documents around a table"
              loading="lazy"
              className="aspect-[16/9] h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105 lg:aspect-[4/3] lg:h-auto"
            />
          </div>
        </section>

        <section aria-labelledby="review-process" className="min-w-0 rounded-2xl bg-[#F1F8F6] px-4 py-7 sm:p-9">
          <h2 id="review-process" className="text-2xl font-bold tracking-tight sm:text-3xl">
            Our <span className="text-[#087568]">Peer Review</span> Process
          </h2>
          <ol className="mt-7">
            {reviewSteps.map(({ icon: Icon, title, description }, index) => (
              <li key={title} className="group relative flex gap-3 pb-7 last:pb-0 sm:gap-5">
                {index < reviewSteps.length - 1 && (
                  <span aria-hidden="true" className="absolute bottom-0 left-5 top-10 w-px bg-[#B3D9D0] sm:left-6 sm:top-12" />
                )}
                <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#B3D9D0] bg-white text-[#087568] transition-colors group-hover:bg-[#087568] group-hover:text-white sm:h-12 sm:w-12">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#087568]">
                    Step {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 text-lg font-bold leading-6">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
