"use client";
import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, Pause, Play, X } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from "@/compat/image";
import hero from "../../../public/scientific-hero.png";

const items = [
  { title: "Quantum Entanglement", author: "Dr. Evelyn Reed", art: "quantum" },
  { title: "AI in Medicine", author: "Dr. Samuel Chen", art: "signal" },
  {
    title: "Keynote Address",
    author: "Conference 2023",
    src: "/photo-1540575467063-178a50c2df87.jpg",
  },
  { title: "Climate Change Models", author: "Dr. Aisha Khan", art: "earth" },
  {
    title: "Networking Session",
    author: "Symposium 2024",
    src: "/scientific-gallery.png",
  },
  {
    title: "Nanotechnology Breakthroughs",
    author: "Dr. Ben Carter",
    art: "nano",
  },
  { title: "Genomic Sequencing", author: "Dr. Lena Petrova", art: "dna" },
  {
    title: "Poster Session",
    author: "Innovation Summit 2024",
    src: "/photo-1552664730-d307ca884978.jpg",
  },
];
const highlights = [
  ["1523580494863-6f3031224c94", "Conference audience"],
  ["1517048676732-d65bc937f952", "Reviewing research together"],
  ["1551288049-bebda4e38f71", "Data visualisation"],
  ["1556761175-5973dc0f32e7", "Group presentation"],
  ["1522202176988-66273c2fd55f", "Research collaboration"],
  ["1542744173-8e7e53415bb0", "Team discussion"],
  ["1589254065878-42c9da997008", "Robotics"],
  ["1455390582262-044cdead277a", "Research writing"],
].map(([id, title]) => ({ src: "/photo-" + id + ".jpg", title }));

const range = (n) => Array.from({ length: n }, (_, i) => i);
const number = (i) => String(i + 1).padStart(2, "0");
const control =
  "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#C9DFDB] bg-white text-[#075E55] transition-colors hover:bg-[#087568] hover:text-white focus-visible:outline-teal-600";

function Artwork({ item, full = false }) {
  const uid = React.useId().replace(/:/g, "");
  if (item.src)
    return (
      <Image
        src={item.src}
        alt=""
        fill
        className={full ? "object-contain" : "object-cover"}
      />
    );
  const { art } = item;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 450"
      className="absolute inset-0 h-full w-full bg-[#062634]"
    >
      <defs>
        <radialGradient id={uid}>
          <stop stopColor={art === "earth" ? "#146596" : "#087568"} />
          <stop offset="1" stopColor="#062634" />
        </radialGradient>
      </defs>
      <rect width="800" height="450" fill={`url(#${uid})`} />
      {range(140).map((i) => (
        <circle
          key={i}
          cx={(i * 83) % 800}
          cy={(i * i * 17) % 449}
          r={(i % 3) + 0.5}
          fill="#afffef"
          opacity=".23"
        />
      ))}
      <g transform="translate(400 225)" stroke="#81F1DC" fill="none">
        {art === "quantum" &&
          [-1, 1].map((side) => (
            <g
              key={side}
              transform={`translate(${side * 118} 0) rotate(${side * 28})`}
            >
              {range(22).map((i) => (
                <ellipse
                  key={i}
                  rx="194"
                  ry="75"
                  transform={`rotate(${i * 5 - 52})`}
                  opacity=".58"
                />
              ))}
              <circle r="16" fill="#FFF4C3" />
              <circle r="29" strokeWidth="10" opacity=".3" />
            </g>
          ))}
        {art === "dna" &&
          range(51).map((i) => {
            const y = 100 * Math.sin(i * 0.24);
            return (
              <g key={i} transform={`rotate(-18) translate(${i * 12 - 300} 0)`}>
                <path d={`M0 ${y} V${-y}`} opacity=".5" strokeWidth="3" />
                <circle cy={y} r="6" fill="#98FFE1" />
                <circle cy={-y} r="6" fill="#FFD89A" />
              </g>
            );
          })}
        {art === "earth" && (
          <g transform="rotate(-23)">
            {range(21).map((i) => (
              <ellipse key={i} rx={(180 * i) / 20} ry="180" opacity=".65" />
            ))}
            {range(19).map((i) => (
              <ellipse
                key={i}
                cy={18 * i - 162}
                rx={Math.sqrt(32400 - (18 * i - 162) ** 2)}
                ry="14"
              />
            ))}
            <ellipse rx="297" ry="55" stroke="#FFD89A" strokeWidth="3" />
            <circle cx="297" r="8" fill="#FFD89A" />
          </g>
        )}
        {art === "signal" && (
          <>
            {range(8).map((i) => (
              <circle key={i} r={65 + i * 17} opacity=".4" />
            ))}
            <path
              d="M-330 0 H-175 L-140 -30 L-95 30 L-38 -135 L20 115 L75 -45 L112 0 H330"
              strokeWidth="7"
              strokeLinejoin="round"
            />
            {[-330, 330].map((x) => (
              <circle key={x} cx={x} r="11" fill="#FFF4C3" />
            ))}
          </>
        )}
        {art === "nano" &&
          range(45).map((i) => (
            <g
              key={i}
              transform={`translate(${((i % 9) - 4) * 63} ${(Math.floor(i / 9) - 2) * 72 + ((i % 9) % 2) * 36 - 18})`}
            >
              <path
                d="M42 0 21 36 -21 36 -42 0 -21 -36 21 -36Z"
                strokeWidth="2"
              />
              <circle cx="42" r="7" fill="#91F6DD" />
              <circle cx="-42" r="7" fill="#FFD89A" />
            </g>
          ))}
      </g>
    </svg>
  );
}

export default function ScientificGalleryPage() {
  const [api, setApi] = useState();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [preview, setPreview] = useState(null);
  const dialog = useRef(null);
  const strip = useRef(null);
  const current = items[index];

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (!api) return;
    const sync = () => {
      const i = api.selectedScrollSnap();
      setIndex(i);
      const row = strip.current;
      const tab = row?.children[i];
      if (tab)
        row.scrollLeft =
          tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
    };
    const stop = () => setPlaying(false);
    api.on("select", sync).on("reInit", sync).on("pointerDown", stop);
    sync();
    return () => {
      api.off("select", sync).off("reInit", sync).off("pointerDown", stop);
    };
  }, [api]);
  useEffect(() => {
    if (!api || !playing) return;
    const timer = setInterval(() => api.scrollNext(), 5000);
    return () => clearInterval(timer);
  }, [api, playing]);
  function show(item) {
    setPlaying(false);
    setPreview(item);
    dialog.current.showModal();
  }

  return (
    <div className="bg-white text-[#0E353B]">
      {/* Scientific Gallery Hero Section */}

      <section className="relative flex min-h-[340px] w-full items-center justify-center overflow-hidden bg-[#10343A] px-5 py-16 text-center md:min-h-[400px] md:py-20">
        {/* Background Image */}

        <Image
          src={hero}
          alt="Scientific research and academic conference exhibition"
          fill
          priority
          className="object-cover object-[65%_center] md:object-center"
        />

        {/* Background Overlay */}

        <div className="absolute inset-0 bg-[#092F35]/50 md:bg-[#092F35]/40" />

        {/* Hero Content */}

        <div className="relative z-10 mx-auto w-full max-w-4xl">
          <h1 className="text-2xl font-bold leading-tight tracking-tight text-white drop-shadow-md sm:text-4xl lg:text-5xl">
            Scientific <span className="text-[#86E8CC]">Gallery</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/95 drop-shadow-sm md:text-[17px]">
            A visual journey through groundbreaking research, scientific
            discoveries and memorable moments from our academic conferences.
          </p>
        </div>
      </section>
      <section
        aria-label="Featured gallery"
        className="mx-auto max-w-6xl px-5 py-9 sm:px-8 lg:py-14"
      >
        <div className="grid overflow-hidden rounded-2xl border border-[#DCEBE7] lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="relative grid min-w-0 items-center bg-[#062634]">
            <Carousel
              opts={{ loop: true }}
              setApi={setApi}
              aria-label="Featured slides"
            >
              <CarouselContent className="ml-0">
                {items.map((item, i) => (
                  <CarouselItem
                    key={item.title}
                    className="relative aspect-video pl-0"
                    aria-hidden={i !== index}
                  >
                    <Artwork item={item} />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
            <button
              type="button"
              aria-label="Enlarge current slide"
              onClick={() => show(current)}
              className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-black/50 text-white hover:bg-black/80"
            >
              <Expand size={18} />
            </button>
          </div>
          <div className="flex flex-col justify-center p-5 sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#087568]">
              {current.art ? "Research illustration" : "Event spotlight"}
            </p>
            <div aria-live={playing ? "off" : "polite"}>
              <h2 className="mt-3 text-balance text-2xl font-bold tracking-tight xl:text-3xl">
                {current.title}
              </h2>
              <p className="mt-2 text-slate-600">{current.author}</p>
            </div>
            <div className="mt-6 flex items-center gap-2 border-t border-slate-200 pt-5">
              <span className="mr-auto text-sm font-semibold tabular-nums">
                {number(index)} / {number(items.length - 1)}
              </span>
              <button
                className={control}
                aria-label="Previous slide"
                onClick={() => {
                  setPlaying(false);
                  api?.scrollPrev();
                }}
              >
                <ArrowLeft size={18} />
              </button>
              <button
                className={control}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? <Pause size={16} /> : <Play size={16} />}
              </button>
              <button
                className={control}
                aria-label="Next slide"
                onClick={() => {
                  setPlaying(false);
                  api?.scrollNext();
                }}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
        <div
          ref={strip}
          className="relative mt-4 flex gap-2 overflow-x-auto py-1 sm:gap-3"
        >
          {items.map((item, i) => (
            <button
              key={item.title}
              aria-label={item.title}
              aria-pressed={index === i}
              onClick={() => {
                setPlaying(false);
                api?.scrollTo(i);
              }}
              className="relative aspect-video min-w-[84px] flex-1 overflow-hidden rounded-lg opacity-60 transition-opacity hover:opacity-100 focus-visible:outline-offset-[-3px] aria-pressed:opacity-100"
            >
              <Artwork item={item} />
              {index === i && (
                <span className="absolute inset-0 rounded-lg border-[3px] border-[#36D7B2]" />
              )}
            </button>
          ))}
        </div>
      </section>
      <section className="bg-[#F3F8F7]">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 className="mb-6 text-3xl font-bold tracking-tight">
            More highlights
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {highlights.map((item) => (
              <button
                key={item.title}
                onClick={() => show(item)}
                className="group text-left"
              >
                <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-teal-50">
                  <span className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105">
                    <Artwork item={item} />
                  </span>
                </span>
                <span className="mt-2 block text-sm font-semibold group-hover:text-teal-700">
                  {item.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <dialog
        ref={dialog}
        aria-label={preview?.title || "Image preview"}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        className="m-auto w-[94vw] max-w-5xl rounded-xl bg-[#062634] p-0 text-white backdrop:bg-black/80"
      >
        {preview && (
          <div>
            <div className="flex items-center justify-between gap-4 p-4">
              <p>{preview.title}</p>
              <button
                aria-label="Close preview"
                className={control}
                onClick={() => dialog.current.close()}
              >
                <X size={18} />
              </button>
            </div>
            <div className="relative h-[70vh]">
              <Artwork item={preview} full />
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
