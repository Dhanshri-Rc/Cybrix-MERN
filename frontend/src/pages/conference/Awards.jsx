import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, BookOpen, UserCheck, Lightbulb } from "lucide-react";
import Image from "@/compat/image";
import BannerCarousel from "@/components/ui/banner-carousel";
const awardCategories = [
    {
        icon: Award,
        title: "Best Paper Award",
        description: "Presented to the author(s) of the most outstanding paper, selected for its originality, technical excellence, and clarity of presentation."
    },
    {
        icon: BookOpen,
        title: "Best Poster Award",
        description: "Awarded to the most innovative and well-presented research poster, recognizing the quality of the research and the effectiveness of the visual display."
    },
    {
        icon: UserCheck,
        title: "Young Researcher Award",
        description: "Recognizing an outstanding young scientist who has shown exceptional promise and has made a significant contribution to their field early in their career."
    },
    {
        icon: Lightbulb,
        title: "Innovation in Technology Award",
        description: "This award celebrates a groundbreaking technological innovation presented at the conference that has the potential for significant real-world impact."
    }
];
export default function AwardsPage() {
    const bannerImages = [
        { src: "/photo-1540575467063-178a50c2df87.jpg", alt: "Awards Ceremony", hint: "awards ceremony" },
        { src: "/photo-1523580494863-6f3031224c94.jpg", alt: "Award Trophy", hint: "award trophy" }
    ];
    return (<div className="bg-secondary/30">
       {/* ================= HERO SECTION ================= */}

<section className="relative isolate flex min-h-[350px] w-full items-center justify-center overflow-hidden bg-[#062B30] md:min-h-[400px]">

  {/* Background Image */}

  <img
    src="/photo-1540575467063-178a50c2df87.jpg"
    alt="Conference Awards and Recognition"
    className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
  />

  {/* Background Overlay */}

  <div className="absolute inset-0 -z-10 bg-[#062B30]/70" />

  {/* Hero Content */}

  <div className="relative z-10 mx-auto max-w-5xl px-5 py-16 text-center md:py-20">

    <h1 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">

      Awards &{" "}

      <span className="text-[#86E8CC]">
        Recognition
      </span>

    </h1>

    <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-white/90 md:text-[17px] md:leading-7">

      Cybrix is committed to celebrating excellence in research
      and innovation. Our awards honor the outstanding contributions
      of researchers and scholars who are pushing the boundaries
      of knowledge.

    </p>

  </div>

</section>

        <section className="w-full py-12 md:py-16 lg:py-14 bg-background">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <div className="grid items-center gap-7 md:grid-cols-2 md:gap-8 lg:gap-12">
                    <div className="group relative aspect-video overflow-hidden rounded-xl shadow-md md:aspect-auto md:min-h-[300px] md:self-stretch">
                         <Image src="/photo-1523580494863-6f3031224c94.jpg" alt="Award Trophy" data-ai-hint="award trophy" fill className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"/>
                    </div>
                    <div className="space-y-4">
                         <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-semibold text-primary">Celebrating Excellence</div>
                        <h2 className="text-balance text-2xl font-bold leading-tight tracking-tight sm:text-3xl">Honoring Groundbreaking Research</h2>
                        <p className="text-left leading-7 text-muted-foreground">
                            The Cybrix Awards program is designed to recognize and celebrate the exceptional achievements of individuals and teams whose work demonstrates scientific rigor, innovation, and the potential for significant impact. By acknowledging these contributions, we aim to inspire the next generation of researchers and foster a culture of excellence within the global academic community. Each award is a testament to the dedication and intellectual curiosity that drives scientific progress forward.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <section className="w-full py-6 md:py-16 lg:py-8">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <div className="mb-8 text-center md:mb-10">
                    <h2 className="text-balance text-2xl font-bold leading-tight tracking-tight sm:text-3xl">Award Categories</h2>
                    <p className="mx-auto mt-3 max-w-2xl text-balance leading-7 text-muted-foreground">
                        We are proud to offer a variety of awards to recognize outstanding work across different formats and career stages.
                    </p>
                </div>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 xl:gap-6">
                {awardCategories.map((award, index) => (<Card key={index} className="flex h-full flex-col rounded-xl border-primary/10 text-center shadow-sm hover:shadow-md motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1">
                    <CardHeader className="items-center space-y-0 px-5 pb-3 pt-6 lg:px-4 xl:px-6">
                        <div className="mb-4 w-fit rounded-full bg-primary/10 p-3">
                        <award.icon className="h-7 w-7 text-primary"/>
                        </div>
                        <CardTitle className="flex items-center justify-center text-balance text-lg font-semibold leading-6 lg:min-h-[3rem]">{award.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow px-5 pb-6 lg:px-4 xl:px-6">
                        <p className="text-sm leading-6 text-muted-foreground">{award.description}</p>
                    </CardContent>
                    </Card>))}
                </div>
            </div>
        </section>
    </div>);
}
