import * as React from "react";
import Image from "@/compat/image";
import { cn } from "@/lib/utils";
export default function BannerCarousel({ images, children, className }) {
    return (<section className={cn("inner-hero relative flex items-center justify-center", className)}>
        {images.map((image, index) => <Image key={index} src={image.src} alt={image.alt} fill priority={!index} className="object-cover" style={{ animationDelay: index * 7 + 's', animationDuration: images.length * 7 + 's' }}/>)}
        {children}
      </section>);
}
