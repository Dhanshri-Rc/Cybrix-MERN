

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { ArrowRight, BookCheck, BrainCircuit, Microscope, ShieldCheck, Database, GitBranch, Cpu, Presentation, GraduationCap, Award, Briefcase, BookOpen, FileText, Shield } from "lucide-react";
import Image from "@/compat/image";
import Link from "@/compat/link";
import { getJournals, Journal } from "@/services/journalService";
import BannerCarousel from '@/components/ui/banner-carousel';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export const metadata = {
  title: 'Home | Academic Publishing & Conference Management',
  description: 'Cybrix empowers researchers and businesses with expert solutions for journal submissions, conference organization, and publication consultancy.',
};


const indexedJournalCategories = [
  {
    title: "Scopus Indexed Journals",
    description: "Scopus Q1/Q2, A Scopus journal is a scholarly journal that is indexed (listed) in Scopus, which is one of the largest abstract and citation databases of peer-reviewed literature, maintained by a Elsevier.",
    imageSrc: "/scopus.png",
    imageHint: "medical biology",
  },
  {
    title: "Web of Science (WoS) Indexed Journals",
    description: "Featuring top-tier journals from SCIE, SSCI, and AHCI for maximum impact and citation.Globally recognized journals ensures high-quality, impactful research",
    imageSrc: "/wos.png",
    imageHint: "science research",
  },
  {
    title: "IEEE Xplore Indexed Journals",
    description: "IEEE Xplore is a leading digital library that hosts high-quality journals, conference papers, Journals and standards in engineering, technology, and computer science.",
    imageSrc: "/IEEE.png",
    imageHint: "engineering technology",
  },
  {
    title: "UGC Care / Peer Review Journals",
    description: "Trusted journals approved by UGC for authentic and credible research publications. Scholarly articles reviewed by experts to ensure quality, accuracy, and reliability.",
    imageSrc: "/photo7.png",
    imageHint: "academic books",
  },
];

const keyServices = [
    {
        icon: Cpu,
        title: "Software Solutions",
        description: "RAMS & SDGMapper for reliability and sustainable development goal tracking."
    },
    {
        icon: Presentation,
        title: "Conference Management",
        description: "End-to-end support for organizing successful academic conferences."
    },
    {
        icon: Award,
        title: "EB-1 Consultancy",
        description: "Expert assistance for navigating the EB-1 visa application process."
    },
    {
        icon: Briefcase,
        title: "Internship Services",
        description: "Connecting talented students with valuable research internship opportunities."
    },
    {
        icon: BookOpen,
        title: "PhD Services",
        description: "Comprehensive support throughout your entire PhD journey."
    },
    {
        icon: FileText,
        title: "Publications Consultancy",
        description: "Assistance with manuscript preparation and publishing in high-impact journals."
    },
]

const partnerLogos = [
  { src: '/photo-1556740738-b6a63e27c4df.jpg', alt: 'Partner 1', hint: 'team meeting' },
  { src: '/photo-1521737604893-d14cc237f11d.jpg', alt: 'Partner 2', hint: 'team collaboration' },
  { src: '/photo-1542744173-8e7e53415bb0.jpg', alt: 'Partner 3', hint: 'business meeting' },
  { src: '/photo-1517048676732-d65bc937f952.jpg', alt: 'Partner 4', hint: 'office work' },
  { src: '/photo-1543269865-cbf427effbad.jpg', alt: 'Partner 5', hint: 'team working' },
  { src: '/photo-1552664730-d307ca884978.jpg', alt: 'Partner 6', hint: 'group discussion' },
  { src: '/photo-1560250056-07ba64664864.jpg', alt: 'Partner 7', hint: 'presentation' },
  { src: '/photo-1542744095-291d1f67b221.jpg', alt: 'Partner 8', hint: 'business workshop' },
  { src: '/photo-1519389950473-47ba0277781c.jpg', alt: 'Partner 9', hint: 'tech team' },
  { src: '/photo-1552581234-26160f608093.jpg', alt: 'Partner 10', hint: 'diverse team' },
];
                                                      

function IndexedJournalsSection() {
  return (
    <section id="highlights" className="w-full py-12 md:py-20 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">Indexed Journals</div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Publish in High-Impact Journals</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We provide comprehensive support for publishing in a wide range of prestigious, indexed journals.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {indexedJournalCategories.map(category => (
            <Card key={category.title} className="group overflow-hidden rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl">
              <div className="relative h-48 w-full">
                <Image
                  src={category.imageSrc}
                  alt={category.title}
                  layout="fill"
                  objectFit="cover"
                  className="transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={category.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              <CardContent className="p-4">
                <h3 className="text-lg font-bold text-primary">{category.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{category.description}</p>
              </CardContent>
              <CardFooter>
                 <Button variant="link" asChild className="p-0">
                    <Link href="/publications">
                        Learn more <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                 </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}


export default function HomePage() {
  return (
    <>
      <section className="home-hero relative min-h-[520px] py-20 w-full flex items-center justify-center overflow-hidden">
          <Image src="/photo-1521737604893-d14cc237f11d.jpg" alt="" priority fill className="object-cover hero-photo" />
          <div className="absolute inset-0 hero-shade" />
          <div className="container px-4 md:px-6 z-20 relative text-center text-white">
              <div className="mx-auto max-w-3xl">
                  <Link href="/publications" className="portfolio">Creative Portfolio</Link>
                  <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight xl:text-7xl">
                      Cybrix
                  </h1>
                  <p className="mt-6 max-w-xl mx-auto text-lg text-white/90 md:text-xl">
                      Our solutions empower researchers and businesses to save time, gain deeper understanding, and move forward with confidence.
                  </p>
                  <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
                      <Button size="lg" asChild>
                          <Link href="/publications">
                              View Portfolio
                              <ArrowRight className="ml-2 h-5 w-5" />
                          </Link>
                      </Button>
                      <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-black" asChild>
                           <Link href="/about">Learn More</Link>
                      </Button>
                  </div>
              </div>
          </div>
      </section>

        <section id="services" className="w-full py-12 md:py-20 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Our Key Services</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Get expert consultancy and support with our advisory firm that stands by your side always.
                    </p>
                </div>
            </div>
            <div className="mt-12">
                <Card className="bg-secondary">
                    <CardContent className="p-8">
                        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
                            {keyServices.map((service) => (
                                <div key={service.title} className="service flex flex-col items-center text-center">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full border bg-background mb-4 service-icon">
                                        <service.icon className="h-6 w-6 text-primary" />
                                    </div>
                                    <h3 className="text-md font-bold">{service.title}</h3>
                                    <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
          </div>
        </section>
        
        <IndexedJournalsSection />

        <section id="partners" className="w-full py-12 md:py-20 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Our Associations & Partners</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We are proud to collaborate with leading institutions and organizations in the academic community.
                </p>
              </div>
            </div>
             <div className="relative mt-12 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
                <div className="flex w-max animate-scroll-x">
                    {[...partnerLogos, ...partnerLogos].map((logo, index) => (
                        <div 
                            key={index}
                            className="mx-8 flex h-16 w-auto items-center justify-center"
                        >
                            <Image 
                                src={logo.src} 
                                width={150} 
                                height={60} 
                                alt={logo.alt} 
                                data-ai-hint={logo.hint}
                                className="h-16 w-auto object-contain" 
                            />
                        </div>
                    ))}
                </div>
            </div>
          </div>
        </section>
    </>
  );
}
