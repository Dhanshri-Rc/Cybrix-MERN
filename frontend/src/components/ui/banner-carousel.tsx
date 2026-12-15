

import * as React from "react";
import Image from "@/compat/image";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { cn } from "@/lib/utils";

interface BannerCarouselProps {
    images: { src: string; alt: string; hint: string }[];
    children: React.ReactNode;
    className?: string;
}

export default function BannerCarousel({ images, children, className }: BannerCarouselProps) {
    return (
      <section className={cn("inner-hero relative flex items-center justify-center",className)}>
        {images.map((image,index) => <Image key={index} src={image.src} alt={image.alt}
          fill priority={!index} className="object-cover" style={{animationDelay: index*7+'s',animationDuration: images.length*7+'s'}} />)}
        {children}
      </section>
    );
}
