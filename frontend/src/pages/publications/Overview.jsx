// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { CheckCircle, AlertTriangle } from "lucide-react";
// import Image from "@/compat/image";
// import BannerCarousel from "@/components/ui/banner-carousel";
// const plagiarismPolicies = [
//     { text: "Plagiarized articles will be rejected (Must be 20% below including references).", icon: AlertTriangle, iconColor: "text-destructive" },
//     { text: "Copying of contents from other articles is strictly prohibited.", icon: AlertTriangle, iconColor: "text-destructive" },
//     { text: "Only articles with 80% original content should be submitted with the expectation of being accepted for our conferences and journals.", icon: CheckCircle, iconColor: "text-green-500" },
//     { text: "Cybrix keenly discourages plagiarism in research articles, proposals and thesis submitted to us.", icon: CheckCircle, iconColor: "text-green-500" },
//     { text: "All articles submitted to Cybrix Conferences and Publications first undergo a plagiarism check before being sent to our editorial board for review.", icon: CheckCircle, iconColor: "text-green-500" },
//     { text: "Articles failing plagiarism check will be subjected to rejection.", icon: AlertTriangle, iconColor: "text-destructive" },
// ];
// const termsAndConditions = [
//     { text: "Note that plagiarized articles will be rejected (Must be 20% below including references).", icon: AlertTriangle, iconColor: "text-destructive" },
//     { text: "Copying of contents from other articles is strictly prohibited.", icon: AlertTriangle, iconColor: "text-destructive" },
//     { text: "Review reports have to be answered by the author accurately. Malpractice will not be tolerated.", icon: CheckCircle, iconColor: "text-green-500" },
//     { text: "The Publisher reserves the right to require payment before publishing.", icon: CheckCircle, iconColor: "text-green-500" },
//     { text: "Payment is due upon receipt of invoices.", icon: CheckCircle, iconColor: "text-green-500" },
//     { text: "All bank charges are payable by the customer.", icon: CheckCircle, iconColor: "text-green-500" },
//     { text: "Any Plagiarism, Poor Figures, Flawed Science, and Uneven quality may lead to the rejection of the paper.", icon: AlertTriangle, iconColor: "text-destructive" },
// ];
// export default function PublicationsOverviewPage() {
//     const bannerImages = [
//         { src: "/photo-1481627834876-b7833e8f5570.jpg", alt: "Library with books", hint: "library books" }
//     ];
//     return (<div className="bg-background">
//        <BannerCarousel images={bannerImages}>
//             <Card className="relative z-20 w-full max-w-3xl bg-background/80 backdrop-blur-sm text-center">
//                 <CardContent className="p-8 md:p-12">
//                     <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight xl:text-6xl mt-2">
//                         <span className="text-primary">Cybrix</span> Publications
//                     </h1>
//                     <p className="mt-6 max-w-2xl mx-auto text-lg text-foreground/80 md:text-xl">
//                         Cybrix Journals are peer-reviewed and collaborative journals that strive to publish the most fascinating and dependable source of current information on Arts & Science, Management, Engineering, and Technology.
//                     </p>
//                 </CardContent>
//             </Card>
//       </BannerCarousel>

//       <section className="w-full py-16 md:py-24">
//             <div className="container mx-auto px-4 md:px-6">
//                 <Card className="overflow-hidden shadow-xl border-primary/10">
//                     <div className="grid md:grid-cols-2">
//                         <div className="p-8 md:p-10 flex flex-col justify-center">
//                             <h2 className="text-3xl font-bold tracking-tight text-primary mb-4">Expert Publishing Assistance</h2>
//                             <p className="text-muted-foreground text-lg">
//                                 Cybrix provides help, assistance, and direction in preparation for SCI and SCIE journal publishing. The SCI & SCIE Indexed Journal Search might be exhausting. Get help with SCI and SCIE Indexed journal publishing.
//                             </p>
//                         </div>
//                         <div className="relative min-h-[300px] md:min-h-0">
//                             <Image src="/photo-1517048676732-d65bc937f952.jpg" alt="Researchers collaborating" data-ai-hint="research collaboration" fill className="object-cover"/>
//                         </div>
//                     </div>
//                 </Card>
//             </div>
//       </section>

//       <section className="w-full pb-16 md:pb-24 bg-secondary/30">
//             <div className="container mx-auto px-4 md:px-6">
//                 <div className="grid lg:grid-cols-2 gap-8">
//                     <Card className="transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-destructive/20 border-t-4 border-destructive">
//                         <CardHeader>
//                             <CardTitle className="text-2xl text-destructive">Plagiarism Policy & Publication Ethics</CardTitle>
//                             <CardDescription>Maintaining the integrity of academic research.</CardDescription>
//                         </CardHeader>
//                         <CardContent>
//                             <ul className="space-y-4">
//                                 {plagiarismPolicies.map((policy, index) => (<li key={index} className="flex items-start gap-3">
//                                         <policy.icon className={`h-5 w-5 mt-0.5 flex-shrink-0 ${policy.iconColor}`}/>
//                                         <span className="text-muted-foreground">{policy.text}</span>
//                                     </li>))}
//                             </ul>
//                         </CardContent>
//                     </Card>
//                     <Card className="transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20 border-t-4 border-primary">
//                         <CardHeader>
//                             <CardTitle className="text-2xl text-primary">Publication Terms & Conditions</CardTitle>
//                             <CardDescription>Guidelines for authors submitting their work.</CardDescription>
//                         </CardHeader>
//                         <CardContent>
//                             <ul className="space-y-4">
//                                 {termsAndConditions.map((term, index) => (<li key={index} className="flex items-start gap-3">
//                                         <term.icon className={`h-5 w-5 mt-0.5 flex-shrink-0 ${term.iconColor}`}/>
//                                         <span className="text-muted-foreground">{term.text}</span>
//                                     </li>))}
//                             </ul>
//                         </CardContent>
//                     </Card>
//                 </div>
//             </div>
//       </section>
//     </div>);
// }

import { Link } from "react-router-dom";
import {
  AlertTriangle, ArrowRight, CheckCircle, FileText, ShieldCheck,
} from "lucide-react";

const plagiarismPolicies = [
    { text: "Plagiarized articles will be rejected (Must be 20% below including references).", icon: AlertTriangle, iconColor: "text-[#AB532F]" },
    { text: "Copying of contents from other articles is strictly prohibited.", icon: AlertTriangle, iconColor: "text-[#AB532F]" },
    { text: "Only articles with 80% original content should be submitted with the expectation of being accepted for our conferences and journals.", icon: CheckCircle, iconColor: "text-[#087568]" },
    { text: "Cybrix keenly discourages plagiarism in research articles, proposals and thesis submitted to us.", icon: CheckCircle, iconColor: "text-[#087568]" },
    { text: "All articles submitted to Cybrix Conferences and Publications first undergo a plagiarism check before being sent to our editorial board for review.", icon: CheckCircle, iconColor: "text-[#087568]" },
    { text: "Articles failing plagiarism check will be subjected to rejection.", icon: AlertTriangle, iconColor: "text-[#AB532F]" },
];
const termsAndConditions = [
    { text: "Note that plagiarized articles will be rejected (Must be 20% below including references).", icon: AlertTriangle, iconColor: "text-[#AB532F]" },
    { text: "Copying of contents from other articles is strictly prohibited.", icon: AlertTriangle, iconColor: "text-[#AB532F]" },
    { text: "Review reports have to be answered by the author accurately. Malpractice will not be tolerated.", icon: CheckCircle, iconColor: "text-[#087568]" },
    { text: "The Publisher reserves the right to require payment before publishing.", icon: CheckCircle, iconColor: "text-[#087568]" },
    { text: "Payment is due upon receipt of invoices.", icon: CheckCircle, iconColor: "text-[#087568]" },
    { text: "All bank charges are payable by the customer.", icon: CheckCircle, iconColor: "text-[#087568]" },
    { text: "Any Plagiarism, Poor Figures, Flawed Science, and Uneven quality may lead to the rejection of the paper.", icon: AlertTriangle, iconColor: "text-[#AB532F]" },
];

const guidelines = [
  {
    id: "publication-ethics",
    title: "Plagiarism Policy & Publication Ethics",
    icon: ShieldCheck,
    items: plagiarismPolicies,
  },
  {
    id: "publication-terms",
    title: "Publication Terms & Conditions",
    icon: FileText,
    items: termsAndConditions,
  },
];

export default function PublicationsOverviewPage() {
  return (
    <div className="bg-white text-[#0E353B]">
      {/* Hero */}
      <section className="relative isolate flex min-h-[340px] items-center justify-center overflow-hidden bg-[#062B30] px-5 py-14 text-center md:min-h-[400px]">
        <img
          src="/photo-1481627834876-b7833e8f5570.jpg"
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-[#062B30]/70" />
        <div className="mx-auto w-full max-w-5xl">
          <h1 className="text-balance text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Cybrix <span className="text-[#86E8CC]">Publications</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-balance leading-7 text-white/95 md:text-[17px] md:leading-8">
            Explore peer-reviewed journals in the arts, sciences, management,
            engineering and technology.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link
              to="/publications"
              className="group inline-flex min-h-12 w-fit max-w-full items-center justify-center gap-2 rounded-lg bg-[#86E8CC] px-5 py-3 text-sm font-bold text-[#082F32] focus-visible:ring-2 focus-visible:ring-[#42BFA3] focus-visible:ring-offset-2 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-0.5 hover:shadow-md hover:bg-white"
            >
              Browse journals
              <ArrowRight size={17} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
            </Link>
            <a
              href="#author-guidelines"
              className="inline-flex min-h-12 w-fit max-w-full items-center justify-center rounded-lg border border-white/70 bg-[#062B30]/30 px-5 py-3 text-sm font-semibold text-white focus-visible:ring-2 focus-visible:ring-[#42BFA3] focus-visible:ring-offset-2 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-0.5 hover:shadow-md hover:bg-white hover:text-[#0E353B]"
            >
              Author guidelines
            </a>
          </div>
        </div>
      </section>

      {/* Publishing assistance */}
      <section className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 md:grid-cols-2 md:gap-10 lg:gap-16 lg:py-20">
        <div>
          <h2 className="text-balance text-3xl font-bold tracking-tight lg:text-4xl">
            Expert Publishing <span className="text-[#087568]">Assistance</span>
          </h2>
          <p className="mt-5 leading-7 text-slate-600">
            Choosing a journal starts with your research question. Cybrix helps
            you compare the scope, readership and submission requirements of
            SCI and SCIE journals.
          </p>
          <p className="mt-4 leading-7 text-slate-600">
            Once you have a shortlist, our team can help you prepare your
            manuscript and check it against the journal’s author guidelines.
          </p>
          <Link
            to="/publications/journal-support"
            className="group mt-5 inline-flex items-center gap-2 py-2 font-semibold text-[#07695C] underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-offset-4 hover:text-[#0E353B]"
          >
            Explore journal support
            <ArrowRight size={18} aria-hidden="true" className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="relative pb-3 pr-3">
          <div aria-hidden="true" className="absolute bottom-0 right-0 h-2/3 w-2/3 rounded-br-[3rem] bg-[#BDEBDD]" />
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl rounded-br-[2.5rem] md:aspect-[5/4] lg:aspect-[16/10]">
            <img
              src="/photo-1517048676732-d65bc937f952.jpg"
              alt="Researchers reviewing documents together at a table"
              loading="lazy"
              className="h-full w-full object-cover motion-safe:transition motion-safe:duration-700 motion-safe:hover:scale-105 hover:brightness-105"
            />
          </div>
        </div>
      </section>

      {/* Author guidelines */}
      <section id="author-guidelines" className="scroll-mt-32 bg-[#F0F8F6] px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-center text-3xl font-bold tracking-tight lg:text-4xl">
            Author <span className="text-[#087568]">Guidelines</span>
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {guidelines.map(({ id, title, icon: Icon, items }) => (
              <article key={id} aria-labelledby={id} className="group motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-teal-900/10 hover:border-[#8DCDBE] rounded-2xl border border-[#D5E7E2] bg-white px-5 sm:px-7">
                <div className="flex min-h-24 items-center gap-4 border-b border-[#DCEBE7] py-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#E3F6F0] text-[#087568] motion-safe:transition-colors motion-safe:duration-300 group-hover:bg-[#087568] group-hover:text-white">
                    <Icon size={23} aria-hidden="true" />
                  </span>
                  <h3 id={id} className="text-balance text-lg font-bold leading-6 sm:text-xl">{title}</h3>
                </div>
                <ul className="divide-y divide-slate-100 py-2">
                  {items.map(({ text, icon: Marker, iconColor }) => (
                    <li key={text} className="flex items-start gap-3 py-3.5 motion-safe:transition-colors hover:text-[#07695C] text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">
                      <Marker size={18} aria-hidden="true" className={`mt-1 shrink-0 ${iconColor}`} />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <p className="text-slate-700">Have a question about the publication terms?</p>
            <Link to="/contact-us" className="group inline-flex w-fit max-w-full items-center justify-center gap-2 rounded-lg bg-[#087568] px-5 py-3 text-sm font-semibold text-white focus-visible:ring-2 focus-visible:ring-[#42BFA3] focus-visible:ring-offset-2 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-0.5 hover:shadow-md hover:bg-[#0E353B]">
              Contact us <ArrowRight size={17} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

