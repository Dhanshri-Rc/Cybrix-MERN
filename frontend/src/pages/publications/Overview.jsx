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
  AlertTriangle,
  ArrowRight,
  CheckCircle,
  FileText,
  ShieldCheck,
} from "lucide-react";


// ==========================================
// PLAGIARISM POLICIES
// ==========================================

const plagiarismPolicies = [
  {
    text: "Plagiarized articles will be rejected (Must be 20% below including references).",
    icon: AlertTriangle,
    iconColor: "text-[#AB532F]",
  },
  {
    text: "Copying of contents from other articles is strictly prohibited.",
    icon: AlertTriangle,
    iconColor: "text-[#AB532F]",
  },
  {
    text: "Only articles with 80% original content should be submitted with the expectation of being accepted for our conferences and journals.",
    icon: CheckCircle,
    iconColor: "text-[#087568]",
  },
  {
    text: "Cybrix keenly discourages plagiarism in research articles, proposals and thesis submitted to us.",
    icon: CheckCircle,
    iconColor: "text-[#087568]",
  },
  {
    text: "All articles submitted to Cybrix Conferences and Publications first undergo a plagiarism check before being sent to our editorial board for review.",
    icon: CheckCircle,
    iconColor: "text-[#087568]",
  },
  {
    text: "Articles failing plagiarism check will be subjected to rejection.",
    icon: AlertTriangle,
    iconColor: "text-[#AB532F]",
  },
];


// ==========================================
// TERMS AND CONDITIONS
// ==========================================

const termsAndConditions = [
  {
    text: "Note that plagiarized articles will be rejected (Must be 20% below including references).",
    icon: AlertTriangle,
    iconColor: "text-[#AB532F]",
  },
  {
    text: "Copying of contents from other articles is strictly prohibited.",
    icon: AlertTriangle,
    iconColor: "text-[#AB532F]",
  },
  {
    text: "Review reports have to be answered by the author accurately. Malpractice will not be tolerated.",
    icon: CheckCircle,
    iconColor: "text-[#087568]",
  },
  {
    text: "The Publisher reserves the right to require payment before publishing.",
    icon: CheckCircle,
    iconColor: "text-[#087568]",
  },
  {
    text: "Payment is due upon receipt of invoices.",
    icon: CheckCircle,
    iconColor: "text-[#087568]",
  },
  {
    text: "All bank charges are payable by the customer.",
    icon: CheckCircle,
    iconColor: "text-[#087568]",
  },
  {
    text: "Any Plagiarism, Poor Figures, Flawed Science, and Uneven quality may lead to the rejection of the paper.",
    icon: AlertTriangle,
    iconColor: "text-[#AB532F]",
  },
];


// ==========================================
// GUIDELINES DATA
// ==========================================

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


// ==========================================
// PUBLICATIONS OVERVIEW PAGE
// ==========================================

export default function PublicationsOverviewPage() {

  return (

    <div className="overflow-hidden bg-white">


      {/* =====================================
                    HERO SECTION
      ===================================== */}

      <section
        data-hero
        className="group/hero relative flex min-h-[340px] w-full
        items-center justify-center overflow-hidden bg-[#10343A]
        py-20 text-center text-white md:min-h-[380px] md:py-20"
      >

        {/* Background Image */}

        <div className="absolute inset-0 overflow-hidden">

          <img
            src="/Modern Study Desk with Academic Journals.png"
            alt=""
            fetchPriority="high"
            className="absolute inset-0 h-full w-full
            object-cover object-center transition-transform
            duration-1000 ease-in-out
            motion-safe:group-hover/hero:scale-105"
          />

        </div>


        {/* Hero Overlay */}

        <div className="pointer-events-none absolute inset-0
          bg-gradient-to-r from-[#092F35]/55
          via-[#092F35]/60 to-[#092F35]/60"
        />


        {/* Hero Content */}

        <div className="container relative z-10 mx-auto px-5 md:px-6">

          <div className="overview-hero-content mx-auto max-w-4xl">

            {/* Small Heading */}

            <span className="inline-flex items-center gap-3
              text-xs font-semibold uppercase tracking-[0.2em]
              text-[#5EEAD4] md:text-sm">

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

              Research · Publish · Discover

              <span className="hidden h-px w-8 bg-[#5EEAD4] sm:block" />

            </span>


            {/* Main Heading */}

            <h1 className="mt-5 text-3xl font-bold tracking-tight
              !text-white sm:text-4xl md:text-5xl lg:text-6xl">

              Cybrix{" "}

              <span className="text-[#86E3CD]">

                Publications

              </span>

            </h1>


            {/* Description */}

            <p className="mx-auto mt-5 max-w-3xl text-base
              leading-relaxed text-white/90 md:text-lg">

              Explore peer-reviewed journals in the arts,
              sciences, management, engineering and technology.

            </p>


            {/* Hero Buttons */}

            <div className="mt-7 flex flex-col items-center
              justify-center gap-3 sm:flex-row sm:gap-4">

              <Link
                to="/publications"
                className="group/btn inline-flex w-fit items-center
                justify-center gap-2 rounded-lg bg-[#5EEAD4]
                px-6 py-3 text-sm font-semibold text-[#10343A]
                transition-all duration-300
                motion-safe:hover:-translate-y-1
                hover:bg-[#99F6E4] hover:shadow-lg
                focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
              >

                Browse journals

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300
                  motion-safe:group-hover/btn:translate-x-1"
                />

              </Link>


              <a
                href="#author-guidelines"
                className="inline-flex w-fit items-center justify-center
                rounded-lg border border-white/70 bg-white/10
                px-6 py-3 text-sm font-semibold text-white
                backdrop-blur-sm transition-all duration-300
                motion-safe:hover:-translate-y-1
                hover:bg-white hover:text-[#10343A]
                focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
              >

                Author guidelines

              </a>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
              PUBLISHING ASSISTANCE
      ===================================== */}

      <section className="w-full bg-white py-8 md:py-12">

        <div className="container mx-auto max-w-6xl px-5 md:px-6">

          <div className="grid items-stretch gap-7
            md:grid-cols-2 lg:gap-12">


            {/* LEFT SIDE CONTENT */}

            <div className="flex flex-col justify-center
              text-center md:text-left">


              {/* Small Heading */}

              <div className="flex items-center justify-center
                gap-2 md:justify-start">

                <span className="h-[2px] w-6 bg-[#0F766E]" />

                <span className="text-xs font-semibold uppercase
                  tracking-wider text-[#0F766E]">

                  Publishing Support

                </span>

              </div>


              {/* Main Heading */}

              <h2 className="mt-3 text-2xl font-bold leading-tight
                tracking-tight text-[#10343A] sm:text-3xl">

                Expert Publishing{" "}

                <span className="text-[#0F766E]">

                  Assistance

                </span>

              </h2>


              <div className="mx-auto mt-3 h-[3px] w-10
                rounded-full bg-[#0F766E] md:mx-0"
              />


              {/* Description */}

              <p className="mt-4 text-sm leading-7
                text-muted-foreground">

                Choosing a journal starts with your research
                question. Cybrix helps you compare the scope,
                readership and submission requirements of SCI
                and SCIE journals.

              </p>


              <p className="mt-3 text-sm leading-7
                text-muted-foreground">

                Once you have a shortlist, our team can help
                you prepare your manuscript and check it against
                the journal’s author guidelines.

              </p>


              {/* Journal Support Button */}

              <div className="mt-5 flex justify-center md:justify-start">

                <Link
                  to="/publications/journal-support"
                  className="group/btn inline-flex items-center
                  justify-center gap-2 rounded-lg bg-[#0F766E]
                  px-5 py-2.5 text-sm font-semibold text-white
                  transition-all duration-300
                  motion-safe:hover:-translate-y-1
                  hover:bg-[#115E59] hover:shadow-md
                  focus-visible:ring-2 focus-visible:ring-[#0F766E]
                  focus-visible:ring-offset-2"
                >

                  Explore journal support

                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform duration-300
                    motion-safe:group-hover/btn:translate-x-1"
                  />

                </Link>

              </div>

            </div>


            {/* RIGHT SIDE IMAGE */}

            <div className="group relative min-h-[240px]
              w-full sm:min-h-[280px]">


              {/* Decorative Background */}

              <div
                aria-hidden="true"
                className="absolute -bottom-2 -right-2 hidden
                h-28 w-28 rounded-xl bg-[#D1F2E8] md:block"
              />


              {/* Main Image */}

              <div className="absolute inset-0 overflow-hidden
                rounded-xl shadow-md">

                <img
                  src="/Collaborative.png"
                  alt="Researchers reviewing documents together at a table"
                  loading="lazy"
                  className="h-full w-full object-cover object-center
                  transition-transform duration-700 ease-in-out
                  motion-safe:group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-0
                  bg-gradient-to-t from-[#10343A]/15 to-transparent"
                />

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
                 AUTHOR GUIDELINES
      ===================================== */}

      <section
        id="author-guidelines"
        className="w-full scroll-mt-32 bg-[#F2F8F7] py-10 md:py-14"
      >

        <div className="container mx-auto max-w-6xl px-5 md:px-6">


          {/* Section Heading */}

          <div className="mx-auto max-w-3xl text-center">

            <div className="flex items-center justify-center gap-3">

              <span className="h-px w-7 bg-[#0F766E]" />

              <span className="text-xs font-semibold uppercase
                tracking-[0.18em] text-[#0F766E]">

                Publication Policies

              </span>

              <span className="h-px w-7 bg-[#0F766E]" />

            </div>


            <h2 className="mt-3 text-2xl font-bold tracking-tight
              text-[#10343A] sm:text-3xl lg:text-4xl">

              Author{" "}

              <span className="text-[#0F766E]">

                Guidelines

              </span>

            </h2>


            <div className="mx-auto mt-4 h-[3px] w-12
              rounded-full bg-[#0F766E]"
            />

          </div>


          {/* GUIDELINE CARDS */}

          <div className="mt-8 grid items-stretch gap-5
            lg:grid-cols-2 lg:gap-6">

            {guidelines.map(({ id, title, icon: Icon, items }) => (

              <article
                key={id}
                aria-labelledby={id}
                className="group flex h-full min-w-0 flex-col
                overflow-hidden rounded-xl border border-[#D5E5E2]
                bg-white shadow-sm transition-all duration-500
                ease-out motion-safe:hover:-translate-y-1
                hover:border-[#0F766E]/40 hover:shadow-lg"
              >


                {/* CARD HEADER */}

                <div className="relative flex min-h-[100px]
                  items-center gap-4 overflow-hidden
                  bg-gradient-to-r from-[#10343A] to-[#115E59]
                  px-5 py-5 sm:px-6">


                  {/* Decorative Circle */}

                  <div className="pointer-events-none absolute
                    -right-10 -top-12 h-36 w-36 rounded-full
                    border border-white/10 transition-transform
                    duration-700 motion-safe:group-hover:scale-125"
                  />


                  {/* Header Icon */}

                  <span className="relative flex h-12 w-12 shrink-0
                    items-center justify-center rounded-xl
                    border border-white/15 bg-white/10
                    text-[#86E3CD] backdrop-blur-sm">

                    <Icon size={25} aria-hidden="true" />

                  </span>


                  {/* Card Title */}

                  <h3
                    id={id}
                    className="relative text-base font-bold
                    leading-6 !text-white sm:text-lg"
                  >

                    {title}

                  </h3>

                </div>


                {/* CARD CONTENT */}

                <div className="flex flex-1 flex-col
                  px-4 py-3 sm:px-5">

                  <ul className="divide-y divide-[#E5EEEC]">

                    {items.map(({
                      text,
                      icon: Marker,
                      iconColor
                    }) => (

                      <li
                        key={text}
                        className="group/item flex items-start
                        gap-3 rounded-lg px-2 py-3.5
                        transition-colors duration-300
                        hover:bg-[#F5FAF9]"
                      >


                        {/* Policy Icon */}

                        <span className={`mt-0.5 flex h-8 w-8
                          shrink-0 items-center justify-center
                          rounded-lg transition-transform
                          duration-300
                          motion-safe:group-hover/item:scale-105
                          ${
                            Marker === AlertTriangle
                              ? "bg-[#FFF1E8]"
                              : "bg-[#E3F6F0]"
                          }
                          ${iconColor}`}>

                          <Marker
                            size={17}
                            aria-hidden="true"
                          />

                        </span>


                        {/* Policy Text */}

                        <p className="pt-1 text-sm leading-6
                          text-slate-600">

                          {text}

                        </p>

                      </li>

                    ))}

                  </ul>

                </div>


                {/* Bottom Decorative Border */}

                <div className="h-[3px] w-0 bg-[#0F766E]
                  transition-all duration-500
                  group-hover:w-full"
                />

              </article>

            ))}

          </div>


          {/* =====================================
                 CONTACT SUPPORT BLOCK
          ===================================== */}

          <div className="mt-6 flex flex-col items-center
            justify-between gap-4 rounded-xl
            border border-[#D5E5E2] bg-white
            px-5 py-5 text-center md:flex-row
            md:px-6 md:text-left">


            {/* Contact Content */}

            <div className="flex flex-col items-center
              gap-3 sm:flex-row md:items-center">

              <div className="flex h-11 w-11 shrink-0
                items-center justify-center rounded-lg
                bg-[#D1F2E8] text-[#0F766E]">

                <FileText size={22} aria-hidden="true" />

              </div>


              <p className="text-sm font-medium leading-6
                text-[#10343A] md:text-base">

                Have a question about the publication terms?

              </p>

            </div>


            {/* Contact Button */}

            <Link
              to="/contact-us"
              className="group/btn inline-flex w-fit shrink-0
              items-center justify-center gap-2 rounded-lg
              bg-[#0F766E] px-5 py-2.5 text-sm font-semibold
              text-white transition-all duration-300
              motion-safe:hover:-translate-y-1
              hover:bg-[#115E59] hover:shadow-md
              focus-visible:ring-2 focus-visible:ring-[#0F766E]
              focus-visible:ring-offset-2"
            >

              Contact us

              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-300
                motion-safe:group-hover/btn:translate-x-1"
              />

            </Link>

          </div>

        </div>

      </section>

    </div>

  );

}

