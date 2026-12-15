// import DOMPurify from "dompurify";
// import { useAsyncValue } from "@/compat/async";
// import { getPageContent } from "@/services/cmsService";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import Image from "@/compat/image";
// import { Target, Eye, Presentation, BookOpen, GraduationCap } from "lucide-react";
// import BannerCarousel from "@/components/ui/banner-carousel";
// import { Separator } from "@/components/ui/separator";
// export const metadata = {
//     title: "About Us",
//     description: "Learn about Cybrix's mission to advance knowledge and foster innovation by connecting the brightest minds from around the globe through conference management, publications, and PhD services.",
//     keywords: ["about us", "mission", "vision", "academic services", "conference management"],
// };
// async function getAboutContent() {
//     const result = await getPageContent("about");
//     if (result.success) {
//         return result.content;
//     }
//     return "<p>Error loading content. Please try again later.</p>";
// }
// const services = [
//     {
//         icon: Presentation,
//         title: "Conference Management",
//         description: "End-to-end support for organizing successful academic conferences and events."
//     },
//     {
//         icon: BookOpen,
//         title: "Publications Consultancy",
//         description: "Expert assistance with manuscript preparation and publishing in high-impact journals."
//     },
//     {
//         icon: GraduationCap,
//         title: "PhD Services",
//         description: "Comprehensive support and guidance throughout your entire PhD journey."
//     },
// ];
// export default function AboutPage() {
//     const content = useAsyncValue(getAboutContent, "<p>Loading content...</p>");
//     const bannerImages = [
//         { src: "/photo-1521737604893-d14cc237f11d.jpg", alt: "A diverse team collaborating on a project in a modern office", hint: "team collaboration" },
//         { src: "/photo-1522202176988-66273c2fd55f.jpg", alt: "A group of professionals working together around a laptop", hint: "team working" }
//     ];
//     return (<>
//       <BannerCarousel images={bannerImages}>
//         <Card className="relative z-20 w-full max-w-3xl bg-background/80 backdrop-blur-sm text-center">
//             <CardContent className="p-8 md:p-12">
//                 <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight xl:text-6xl mt-2">
//                     About Cybrix
//                 </h1>
//                 <p className="mt-6 max-w-xl mx-auto text-lg text-foreground/80 md:text-xl">
//                     Discover our mission to advance knowledge and foster innovation by connecting the brightest minds from around the globe.
//                 </p>
//             </CardContent>
//         </Card>
//       </BannerCarousel>


//       <section className="bg-background">
//         <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
//             <Card className="shadow-xl overflow-hidden border-primary/10 bg-secondary/30">
//             <div className="grid md:grid-cols-2 items-center">
//                 <div className="relative h-64 md:h-full min-h-[400px]">
//                 <Image src="/photo-1522202176988-66273c2fd55f.jpg" alt="A group of professionals working together around a laptop" data-ai-hint="team collaboration" fill className="object-cover"/>
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"/>
//                 </div>
//                 <div className="p-8 md:p-12">
//                     <div className="prose prose-lg max-w-none prose-img:rounded-lg prose-img:shadow-md prose-img:mx-auto text-foreground" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(content || "") }}/>
//                 </div>
//             </div>
//             </Card>
//         </div>
//       </section>

//       <section className="bg-secondary/30">
//         <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
//           <div className="relative grid md:grid-cols-2 gap-x-12 max-w-5xl mx-auto">
//               <Separator orientation="vertical" className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 hidden md:block"/>
//               <div className="flex flex-col items-center md:items-end text-center md:text-right p-8">
//                   <div className="p-4 bg-primary/10 rounded-full w-fit mb-4">
//                       <Target className="h-10 w-10 text-primary"/>
//                   </div>
//                   <h3 className="text-2xl font-bold mb-2">Our Mission</h3>
//                   <p className="text-muted-foreground">
//                       To provide a premier platform for researchers, academics, and industry professionals to present and discuss the most recent innovations, trends, and concerns in various fields of study, fostering a collaborative environment for the advancement of knowledge.
//                   </p>
//               </div>
//               <div className="flex flex-col items-center md:items-start text-center md:text-left p-8">
//                   <div className="p-4 bg-primary/10 rounded-full w-fit mb-4">
//                       <Eye className="h-10 w-10 text-primary"/>
//                   </div>
//                   <h3 className="text-2xl font-bold mb-2">Our Vision</h3>
//                   <p className="text-muted-foreground">
//                       To be a leading global facilitator of scientific and technological innovation, recognized for our commitment to quality, integrity, and the dissemination of high-impact research that addresses the challenges of today and shapes the world of tomorrow.
//                   </p>
//               </div>
//           </div>
//         </div>
//       </section>

//       <section className="bg-background">
//         <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
//             <div className="text-center mb-12">
//                 <h2 className="text-3xl font-bold tracking-tighter">Our Services</h2>
//                 <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
//                     We offer a comprehensive range of services to support your research and publication goals.
//                 </p>
//             </div>
//             <div className="grid gap-8 md:grid-cols-3">
//                 {services.map((service, index) => (<Card key={service.title} className="text-center group transition-all duration-300 ease-in-out hover:shadow-2xl hover:border-primary/20 border-2 border-transparent bg-secondary/30">
//                         <CardHeader className="items-center">
//                             <div className="p-4 bg-white rounded-full w-fit mb-3 shadow-inner group-hover:scale-110 transition-transform duration-300">
//                                 <service.icon className="h-8 w-8 text-primary"/>
//                             </div>
//                         </CardHeader>
//                         <CardContent>
//                            <CardTitle className="mb-2 text-lg">{service.title}</CardTitle>
//                             <p className="text-muted-foreground text-sm">{service.description}</p>
//                         </CardContent>
//                     </Card>))}
//             </div>
//         </div>
//       </section>
//     </>);
// }

//         import { useState, useEffect } from "react";
// import DOMPurify from "dompurify";
// import { useAsyncValue } from "@/compat/async";
// import { getPageContent } from "@/services/cmsService";

// import {
//   Target,
//   Eye,
//   Presentation,
//   BookOpen,
//   GraduationCap,
// } from "lucide-react";

// export const metadata = {
//   title: "About Us",
//   description:
//     "Learn about Cybrix's mission to advance knowledge and foster innovation by connecting the brightest minds from around the globe through conference management, publications, and PhD services.",
//   keywords: [
//     "about us",
//     "mission",
//     "vision",
//     "academic services",
//     "conference management",
//   ],
// };

// async function getAboutContent() {
//   const result = await getPageContent("about");

//   if (result.success) {
//     return result.content;
//   }

//   return "<p>Error loading content. Please try again later.</p>";
// }

// const bannerImages = [
//   {
//     src: "/about-hero.png",
//     alt: "Academic Research Collaboration",
//   },
//   {
//     src: "/about-team.png",
//     alt: "Academic Conference",
//   },
// ];

// const services = [
//   {
//     icon: Presentation,
//     title: "Conference Management",
//     description:
//       "End-to-end support for organizing successful academic conferences and events.",
//   },
//   {
//     icon: BookOpen,
//     title: "Publications Consultancy",
//     description:
//       "Expert assistance with manuscript preparation and publishing in high-impact journals.",
//   },
//   {
//     icon: GraduationCap,
//     title: "PhD Services",
//     description:
//       "Comprehensive support and guidance throughout your entire PhD journey.",
//   },
// ];

// export default function AboutPage() {
//   const content = useAsyncValue(
//     getAboutContent,
//     "<p>Loading content...</p>"
//   );

//   const [currentImage, setCurrentImage] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentImage((prev) => (prev + 1) % bannerImages.length);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <>
//       {/* ================= HERO SECTION ================= */}

// <section className="relative flex min-h-[320px] w-full items-center justify-center overflow-hidden py-14 md:min-h-[360px] lg:min-h-[400px]">

//   {/* Background Images */}

//   {bannerImages.map((image, index) => (
//     <img
//       key={image.src}
//       src={image.src}
//       alt={image.alt}
//       className={`absolute inset-0 h-full w-full object-cover object-[center_35%] transition-opacity duration-1000 ease-in-out ${
//         currentImage === index
//           ? "opacity-100"
//           : "opacity-0"
//       }`}
//     />
//   ))}

//   {/* Gradient Overlay */}

//   <div className="absolute inset-0 bg-gradient-to-r from-[#E3F6F0]/45 via-[#E3F6F0]/90 to-[#E3F6F0]/45" />

//   {/* Mobile Overlay */}

//   <div className="absolute inset-0 bg-[#E3F6F0]/30 md:hidden" />

//   {/* Hero Content */}

//   <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">

//     <h1 className="text-3xl font-bold tracking-tight text-[#0E353B] sm:text-4xl md:text-5xl">
//       About <span className="text-[#087F70]">Cybrix</span>
//     </h1>

//     {/* Decorative Line */}

//     <div className="mx-auto mt-4 h-[3px] w-16 rounded-full bg-[#087F70]" />

//     <p className="mx-auto mt-5 max-w-lg text-base font-medium leading-7 text-[#24474A] md:text-lg md:leading-8">
//       Discover our mission to advance knowledge and foster
//       innovation by connecting the brightest minds from
//       around the globe.
//     </p>

//   </div>

// </section>

//       {/* ================= ABOUT SECTION ================= */}

//       <section className="bg-white py-14 md:py-20">

//         <div className="mx-auto max-w-7xl px-5 md:px-8">

//           <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">

//             {/* About Image */}

//             <div className="group relative overflow-hidden rounded-2xl">

//               <img
//                 src="/photo-1522202176988-66273c2fd55f.jpg"
//                 alt="Research team collaboration"
//                 loading="lazy"
//                 className="h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-[400px]"
//               />

//             </div>

//             {/* About Content */}

//             <div>

//               <div className="mb-4 flex items-center gap-3">

//                 <span className="h-[2px] w-10 bg-[#087F70]" />

//                 <span className="text-sm font-semibold uppercase tracking-widest text-[#087F70]">
//                   Who We Are
//                 </span>

//               </div>

//               <div
//                 className="prose max-w-none text-base leading-8 text-gray-600 prose-headings:text-[#0E353B] prose-img:rounded-xl"
//                 dangerouslySetInnerHTML={{
//                   __html: DOMPurify.sanitize(content || ""),
//                 }}
//               />

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* ================= MISSION AND VISION ================= */}

//       <section className="bg-[#F0FAF7] py-14 md:py-20">

//         <div className="mx-auto max-w-7xl px-5 md:px-8">

//           <div className="grid gap-8 md:grid-cols-2">

//             {/* Mission */}

//             <div className="group rounded-2xl border border-[#D7EEE8] bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl md:p-10">

//               <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E3F6F0] text-[#087F70] transition-colors duration-300 group-hover:bg-[#087F70] group-hover:text-white">

//                 <Target className="h-8 w-8" />

//               </div>

//               <h2 className="mb-4 text-2xl font-bold text-[#0E353B] md:text-3xl">
//                 Our Mission
//               </h2>

//               <p className="text-base leading-8 text-gray-600">
//                 To provide a premier platform for researchers,
//                 academics, and industry professionals to present
//                 and discuss the most recent innovations, trends,
//                 and concerns in various fields of study, fostering
//                 a collaborative environment for the advancement
//                 of knowledge.
//               </p>

//             </div>

//             {/* Vision */}

//             <div className="group rounded-2xl border border-[#D7EEE8] bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl md:p-10">

//               <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E3F6F0] text-[#087F70] transition-colors duration-300 group-hover:bg-[#087F70] group-hover:text-white">

//                 <Eye className="h-8 w-8" />

//               </div>

//               <h2 className="mb-4 text-2xl font-bold text-[#0E353B] md:text-3xl">
//                 Our Vision
//               </h2>

//               <p className="text-base leading-8 text-gray-600">
//                 To be a leading global facilitator of scientific
//                 and technological innovation, recognized for our
//                 commitment to quality, integrity, and the
//                 dissemination of high-impact research that
//                 addresses the challenges of today and shapes the
//                 world of tomorrow.
//               </p>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* ================= SERVICES SECTION ================= */}

//       <section className="bg-white py-14 md:py-20">

//         <div className="mx-auto max-w-7xl px-5 md:px-8">

//           {/* Section Heading */}

//           <div className="mb-12 text-center">

//             <h2 className="text-3xl font-bold tracking-tight text-[#0E353B] md:text-4xl">
//               Our <span className="text-[#087F70]">Services</span>
//             </h2>

//             <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#087F70]" />

//             <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600">
//               We offer a comprehensive range of services to
//               support your research and publication goals.
//             </p>

//           </div>

//           {/* Service Cards */}

//           <div className="grid gap-7 md:grid-cols-3">

//             {services.map((service) => (

//               <div
//                 key={service.title}
//                 className="group rounded-2xl border border-gray-200 bg-white p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#087F70] hover:shadow-xl"
//               >

//                 <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#E3F6F0] text-[#087F70] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#087F70] group-hover:text-white">

//                   <service.icon className="h-8 w-8" />

//                 </div>

//                 <h3 className="mb-3 text-xl font-bold text-[#0E353B] transition-colors duration-300 group-hover:text-[#087F70]">
//                   {service.title}
//                 </h3>

//                 <p className="text-sm leading-7 text-gray-600">
//                   {service.description}
//                 </p>

//               </div>

//             ))}

//           </div>

//         </div>

//       </section>

//     </>
//   );
// }



import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import DOMPurify from "dompurify";
import { useAsyncValue } from "@/compat/async";
import { getPageContent } from "@/services/cmsService";

import {
  ArrowRight,
  Target,
  Eye,
  Presentation,
  BookOpen,
  GraduationCap,
  Check
} from "lucide-react";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Cybrix's mission to advance knowledge and foster innovation by connecting the brightest minds from around the globe through conference management, publications, and PhD services.",
  keywords: [
    "about us",
    "mission",
    "vision",
    "academic services",
    "conference management",
  ],
};

async function getAboutContent() {
  const result = await getPageContent("about");

  if (result.success) {
    return result.content;
  }

  return "<p>Error loading content. Please try again later.</p>";
}

const bannerImages = [
  {
    src: "/about-hero.png",
    alt: "Academic Research Collaboration",
  },
  {
    src: "/about-team.png",
    alt: "Academic Conference",
  },
];

const principles = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To provide a premier platform for researchers, academics, and industry professionals to present and discuss the most recent innovations, trends, and concerns in various fields of study, fostering a collaborative environment for the advancement of knowledge.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description: "To be a leading global facilitator of scientific and technological innovation, recognized for our commitment to quality, integrity, and the dissemination of high-impact research that addresses the challenges of today and shapes the world of tomorrow.",
  },
];

const services = [
  {
    icon: Presentation,
    href: "/conference",
    photo: "/photo-1523580494863-6f3031224c94.jpg",
    label: "Explore conferences",
    title: "Conference Management",
    description:
      "End-to-end support for organizing successful academic conferences and events.",
  },
  {
    icon: BookOpen,
    href: "/publications",
    photo: "/photo-1456513080510-7bf3a84b82f8.jpg",
    label: "Explore publications",
    title: "Publications Consultancy",
    description:
      "Expert assistance with manuscript preparation and publishing in high-impact journals.",
  },
  {
    icon: GraduationCap,
    href: "/research-support",
    photo: "/photo-1543269865-cbf427effbad.jpg",
    label: "Explore research support",
    title: "PhD Services",
    description:
      "Comprehensive support and guidance throughout your entire PhD journey.",
  },
];

export default function AboutPage() {
  const content = useAsyncValue(
    getAboutContent,
    "<p>Loading content...</p>"
  );

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % bannerImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* ================= HERO SECTION ================= */}

<section className="relative flex min-h-[320px] w-full items-center justify-center overflow-hidden py-14 md:min-h-[360px] lg:min-h-[400px]">

  {/* Background Images */}

  {bannerImages.map((image, index) => (
    <img
      key={image.src}
      src={image.src}
      alt={image.alt}
      className={`absolute inset-0 h-full w-full object-cover object-[center_35%] transition-opacity duration-1000 ease-in-out ${
        currentImage === index
          ? "opacity-100"
          : "opacity-0"
      }`}
    />
  ))}

  {/* Gradient Overlay */}

  <div className="absolute inset-0 bg-gradient-to-r from-[#E3F6F0]/45 via-[#E3F6F0]/90 to-[#E3F6F0]/45" />

  {/* Mobile Overlay */}

  <div className="absolute inset-0 bg-[#E3F6F0]/30 md:hidden" />

  {/* Hero Content */}

  <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">

    <h1 className="text-3xl font-bold tracking-tight text-[#0E353B] sm:text-4xl md:text-5xl">
      About <span className="text-[#087F70]">Cybrix</span>
    </h1>

    {/* Decorative Line */}

    <div className="mx-auto mt-4 h-[3px] w-16 rounded-full bg-[#087F70]" />

    <p className="mx-auto mt-5 max-w-lg text-base font-medium leading-7 text-[#24474A] md:text-lg md:leading-8">
      Discover our mission to advance knowledge and foster
      innovation by connecting the brightest minds from
      around the globe.
    </p>

  </div>

</section>

      {/* Who we are */}
      <section className="bg-white px-5 py-14 text-[#0E353B] sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="relative isolate pb-4 pl-4">
            <div aria-hidden="true" className="absolute bottom-0 left-0 -z-10 h-3/4 w-2/3 rounded-bl-[4rem] bg-[#BDEBDD]" />
            <img
              src="/photo-1522202176988-66273c2fd55f.jpg"
              alt="A team collaborating around a laptop"
              loading="lazy"
              className="aspect-[16/10] w-full rounded-xl rounded-bl-[3.5rem] object-cover lg:aspect-[5/4]"
            />
          </div>
          {/* About Content */}

<div className="min-w-0">

  <h2 className="mb-5 text-3xl font-bold tracking-tight text-[#0E353B] sm:text-4xl">
    Who <span className="text-[#087568]">We Are</span>
  </h2>

  {/* Existing CMS Content */}

  <div
    className="prose max-w-none text-base leading-7 text-gray-600"
    dangerouslySetInnerHTML={{
      __html: DOMPurify.sanitize(content || ""),
    }}
  />

  {/* Additional Content */}

  <p className="mt-4 text-justify text-base leading-7 text-gray-600">
    At Cybrix, we support researchers, academicians, and
    organizations throughout their research journey. From
    developing research ideas and preparing manuscripts to
    organizing academic conferences, we help individuals and
    institutions share their work with a wider audience.
  </p>

  <p className="mt-4 text-justify text-base leading-7 text-gray-600">
    Our approach combines academic expertise, ethical research
    practices, and personalized guidance to encourage meaningful
    collaboration and knowledge exchange across disciplines.
  </p>

  {/* Key Highlights */}

  {/* <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2">

    {[
      "Research Guidance",
      "Publication Support",
      "Conference Management",
      "Academic Collaboration",
    ].map((item) => (

      <div
        key={item}
        className="flex items-center gap-2"
      >

        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DDF5EE]">

          <Check
            className="h-4 w-4 text-[#087568]"
            strokeWidth={2.5}
          />

        </div>

        <span className="text-sm font-medium text-[#0E353B]">
          {item}
        </span>

      </div>

    ))}

  </div> */}

  {/* Contact Button */}

  <Link
    to="/contact-us"
    className="group mt-7 inline-flex items-center gap-3 rounded-lg bg-[#087568] px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-[#0E353B] hover:shadow-lg"
  >

    Contact Us

    <ArrowRight
      size={18}
      className="transition-transform duration-300 group-hover:translate-x-1"
    />

  </Link>

</div>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="relative isolate overflow-hidden bg-[#0E353B] px-5 py-14 sm:px-8 lg:py-20">
        <div aria-hidden="true" className="absolute -right-40 -top-48 -z-10 h-96 w-96 rounded-full border border-white/10 ring-[48px] ring-white/[0.03]" />
        <div className="mx-auto grid max-w-6xl gap-9 md:grid-cols-2 md:gap-12">
          {principles.map(({ icon: Icon, title, description }) => (
            <article key={title} className="border-white/20 last:border-t last:pt-9 md:last:border-l md:last:border-t-0 md:last:pl-12 md:last:pt-0">
              <div className="mb-5 flex items-center gap-4">
                <Icon className="h-9 w-9 text-[#79E2C5]" strokeWidth={1.6} aria-hidden="true" />
                <h2 className="text-3xl font-semibold tracking-tight text-white">{title}</h2>
              </div>
              <p className="text-base leading-8 text-[#D7EAE7]">{description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-[#F5FAF9] px-5 py-14 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#0E353B] sm:text-4xl">
            Our <span className="text-[#087568]">Services</span>
          </h2>
          <p className="mb-9 mt-3 max-w-2xl leading-7 text-slate-600">
            We offer a comprehensive range of services to support your research and publication goals.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map(({ icon: Icon, title, description, photo, href, label }) => (
              <Link key={href} to={href} className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#D9E8E4] bg-white transition-shadow hover:shadow-lg focus-visible:outline-offset-4">
                <div className="aspect-[2/1] overflow-hidden">
                  <img src={photo} alt="" loading="lazy" className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col px-6 pb-6">
                  <span className="relative -mt-6 mb-4 grid h-12 w-12 place-items-center rounded-xl bg-[#D6F5EB] text-[#076456] ring-4 ring-white">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-bold text-[#0E353B]">{title}</h3>
                  <p className="mb-6 mt-3 leading-7 text-slate-600">{description}</p>
                  <span className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-[#087568]">
                    {label}
                    <ArrowRight aria-hidden="true" size={18} className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
