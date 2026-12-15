import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ArrowRight, Cpu, Presentation, Award, Briefcase, BookOpen, FileText } from "lucide-react";
import Image from "@/compat/image";
import Link from "@/compat/link";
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
];
const partnerLogos = [
  {
    "src": "/army%20institute.png",
    "alt": "Army Institute of Technology"
  },
  {
    "src": "/Bharti%20vidyapith.png",
    "alt": "Bharati Vidyapeeth"
  },
  {
    "src": "/city%20university%20punjab.jpeg",
    "alt": "CT University"
  },
  {
    "src": "/csmss.jpeg",
    "alt": "CSMSS"
  },
  {
    "src": "/data%20meghe%20wardha.png",
    "alt": "Datta Meghe Institute of Higher Education and Research"
  },
  {
    "src": "/deogiri%20aurangabad.jpeg",
    "alt": "Deogiri Institute of Engineering and Management Studies"
  },
  {
    "src": "/dypatil.jpeg",
    "alt": "D Y Patil University"
  },
  {
    "src": "/iiit.jpeg",
    "alt": "Indian Institute of Information Technology"
  },
  {
    "src": "/kkr%20guntur.png",
    "alt": "KKR & KSR Institute of Technology and Sciences"
  },
  {
    "src": "/krishana.png",
    "alt": "Krishna Institute of Medical Sciences"
  },
  {
    "src": "/lovely%20university.png",
    "alt": "Lovely Professional University"
  },
  {
    "src": "/Mahsa%20Malaysiaya.png",
    "alt": "MAHSA University"
  },
  {
    "src": "/manipal.png",
    "alt": "Manipal University"
  },
  {
    "src": "/modern%20institute.jpeg",
    "alt": "Modern Institute"
  },
  {
    "src": "/nitwarangal.png",
    "alt": "NIT Warangal"
  },
  {
    "src": "/noida.png",
    "alt": "Noida International University"
  },
  {
    "src": "/Nus.png",
    "alt": "National University of Singapore"
  },
  {
    "src": "/priyadarshani.png",
    "alt": "Priyadarshini College of Engineering"
  },
  {
    "src": "/ramdeobaba.jpeg",
    "alt": "Ramdeobaba University"
  },
  {
    "src": "/rl%20jalapa.png",
    "alt": "R. L. Jalappa Institute of Technology"
  },
  {
    "src": "/sanjevini%C2%A0kopargoa.png",
    "alt": "Sanjivani Group of Institutes"
  },
  {
    "src": "/ssvps.png",
    "alt": "SSVPS"
  },
  {
    "src": "/suryodaya.jpeg",
    "alt": "Suryodaya College"
  },
  {
    "src": "/syboisis.png",
    "alt": "Symbiosis"
  },
  {
    "src": "/vincentpalloti.jpeg",
    "alt": "St. Vincent Pallotti College of Engineering and Technology"
  },
  {
    "src": "/Vnit.jpeg",
    "alt": "VNIT Nagpur"
  }
];

function IndexedJournalsSection() {
  return (
    <section
      id="highlights"
      className="w-full bg-secondary py-14 md:py-20"
    >
      <div className="container mx-auto px-4 md:px-6">

        {/* Section Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Indexed Journals
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Publish in High-Impact Journals
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            We provide comprehensive support for publishing
            in a wide range of prestigious, indexed journals.
          </p>

        </div>

        {/* Journal Cards */}

        <div className="mt-12 grid auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {indexedJournalCategories.map((category) => (

            <Card
              key={category.title}
              className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-background shadow-sm transition-all duration-500 ease-in-out hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl"
            >

              {/* Card Image */}

              <div className="relative h-[200px] w-full shrink-0 overflow-hidden">

                <img
                  src={category.imageSrc}
                  alt={category.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-110"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

              </div>

              {/* Card Content */}

              <CardContent className="flex flex-1 flex-col px-5 pb-3 pt-5">

                <h3 className="min-h-[56px] text-lg font-bold leading-7 text-primary">
                  {category.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {category.description}
                </p>

              </CardContent>

              {/* Card Footer */}

              <CardFooter className="mt-auto px-5 pb-5 pt-3">

                <Button
                  variant="link"
                  asChild
                  className="group/btn h-auto p-0 font-semibold text-primary"
                >

                  <Link
                    href="/publications"
                    className="inline-flex items-center gap-2"
                  >
                    Learn More

                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1.5" />

                  </Link>

                </Button>

              </CardFooter>

            </Card>

          ))}

        </div>

      </div>
    </section>
  );
}
function HeroBackgroundVideo() {
    const ref = useRef(null);
    const [enabled, setEnabled] = useState(false);
    const [failed, setFailed] = useState(false);
    useEffect(() => {
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setEnabled(!media.matches);
        update();
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, []);
    useEffect(() => {
        if (enabled && ref.current) ref.current.play().catch(() => {});
    }, [enabled]);
    if (!enabled || failed) return null;
    return <video ref={ref} className="absolute inset-0 h-full w-full object-cover pointer-events-none" autoPlay muted loop playsInline preload="metadata" poster="/photo-1521737604893-d14cc237f11d.jpg" aria-hidden="true" onError={() => setFailed(true)}>
        <source src="/hero-background.mp4" type="video/mp4" />
    </video>;
}

export default function HomePage() {
    return (<>
      <section className="home-hero relative min-h-[520px] py-20 w-full flex items-center justify-center overflow-hidden">
          <Image src="/photo-1521737604893-d14cc237f11d.jpg" alt="" priority fill className="object-cover hero-photo"/>
          <HeroBackgroundVideo />
          <div className="absolute inset-0 hero-shade"/>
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
                              <ArrowRight className="ml-2 h-5 w-5"/>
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
                            {keyServices.map((service) => (<div key={service.title} className="service flex flex-col items-center text-center">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full border bg-background mb-4 service-icon">
                                        <service.icon className="h-6 w-6 text-primary"/>
                                    </div>
                                    <h3 className="text-md font-bold">{service.title}</h3>
                                    <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
                                </div>))}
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
                    {[...partnerLogos, ...partnerLogos].map((logo, index) => (<div key={index} aria-hidden={index >= partnerLogos.length ? true : undefined} className="mx-8 flex h-16 w-auto items-center justify-center">
                            <Image src={logo.src} width={150} height={60} alt={logo.alt} priority className="h-16 w-auto object-contain"/>
                        </div>))}
                </div>
            </div>
          </div>
        </section>
    </>);
}
