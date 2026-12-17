import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { useEffect, useState, useCallback, useMemo } from "react";
import { getConferences } from "@/services/conferenceService";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

import Image from "@/compat/image";
import Link from "@/compat/link";

import {
  Calendar,
  Eye,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { getCurrentDateInIndia } from "@/lib/utils";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import ConferenceSidebarForm from "@/components/forms/conference-sidebar-form";


// ==========================================
// ORIGINAL MONTHS DATA
// ==========================================

const months = [
  { name: "January", value: 0 },
  { name: "February", value: 1 },
  { name: "March", value: 2 },
  { name: "April", value: 3 },
  { name: "May", value: 4 },
  { name: "June", value: 5 },
  { name: "July", value: 6 },
  { name: "August", value: 7 },
  { name: "September", value: 8 },
  { name: "October", value: 9 },
  { name: "November", value: 10 },
  { name: "December", value: 11 },
];


// ==========================================
// ORIGINAL INDEXING LOGOS
// ==========================================

const indexingLogos = [
  {
    src: "/photo (1).png",
    alt: "DOAJ",
    hint: "logo brand",
  },
  {
    src: "/photo (2).png",
    alt: "Scopus",
    hint: "logo company",
  },
  {
    src: "/photo (3).png",
    alt: "EBSCO",
    hint: "logo tech",
  },
  {
    src: "/photo (4).png",
    alt: "Crossref",
    hint: "logo business",
  },
  {
    src: "/photo (5).png",
    alt: "DOAJ",
    hint: "logo brand",
  },
  {
    src: "/photo (6).png",
    alt: "Scopus",
    hint: "logo company",
  },
  {
    src: "/photo (7).png",
    alt: "EBSCO",
    hint: "logo tech",
  },
  {
    src: "/photo (8).png",
    alt: "Crossref",
    hint: "logo business",
  },
];


// ==========================================
// CONFERENCES PAGE
// ==========================================

export default function ConferencesPage() {

  const [allConferences, setAllConferences] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const { toast } = useToast();

  const [currentDate, setCurrentDate] = useState(null);

  // ORIGINAL PAGINATION STATE

  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);


  // ORIGINAL DATE LOGIC

  useEffect(() => {
    setCurrentDate(getCurrentDateInIndia());
  }, []);


  // ORIGINAL FETCHING LOGIC

  const fetchConferences = useCallback(async () => {
    setIsLoading(true);

    try {
      const data = await getConferences();

      setAllConferences(data);

    } catch (error) {

      console.error("Error fetching conferences:", error);

      toast({
        title: "Error",
        description: "Could not fetch conferences.",
        variant: "destructive",
      });

    } finally {

      setIsLoading(false);

    }

  }, [toast]);


  useEffect(() => {
    fetchConferences();
  }, [fetchConferences]);


  // ORIGINAL UPCOMING CONFERENCES FILTER

  const { upcomingConferences } = useMemo(() => {

    if (!currentDate) {
      return { upcomingConferences: [] };
    }

    const upcoming = allConferences
      .filter(
        (conf) =>
          conf.dateObject &&
          conf.dateObject.getTime() >= currentDate.getTime()
      )
      .sort(
        (a, b) =>
          a.dateObject.getTime() - b.dateObject.getTime()
      );

    return {
      upcomingConferences: upcoming,
    };

  }, [allConferences, currentDate]);


  // ORIGINAL PAGINATION LOGIC

  const totalPages = Math.ceil(
    upcomingConferences.length / rowsPerPage
  );

  const paginatedConferences = upcomingConferences.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );


  return (

    <div className="overflow-hidden bg-[#F5FAF9]">


      {/* =====================================
              HERO AND CONFERENCE CAROUSEL
      ===================================== */}

      <section
        data-hero
        className="group/hero relative w-full
        overflow-hidden bg-[#10343A]
        py-10 text-white md:py-14 lg:py-16"
      >

        {/* Background Image */}

        <div className="absolute inset-0 overflow-hidden">

          <Image
            src="/photo-1540575467063-178a50c2df87.jpg"
            alt="Conference background"
            data-ai-hint="conference audience"
            fill
            className="object-cover object-center
            transition-transform duration-1000 ease-in-out
            motion-safe:group-hover/hero:scale-105"
          />

        </div>


        {/* Background Overlay */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0
          bg-gradient-to-b from-[#092F35]/75
          via-[#092F35]/80 to-[#092F35]/90"
        />


        {/* HERO CONTENT */}

        <div className="container relative z-10 mx-auto
          max-w-7xl px-5 md:px-8">


          {/* HERO HEADING */}

          <div className="conference-hero-content
            mx-auto mb-8 max-w-5xl text-center
            md:mb-10">


            <div className="flex items-center
              justify-center gap-3">

              <span className="hidden h-px w-8
                bg-[#5EEAD4] sm:block"
              />

              <span className="text-xs font-semibold
                uppercase tracking-[0.2em]
                text-[#5EEAD4] md:text-sm">

                Connect · Collaborate · Innovate

              </span>

              <span className="hidden h-px w-8
                bg-[#5EEAD4] sm:block"
              />

            </div>


            <h1 className="mt-4 text-3xl font-bold
              leading-tight tracking-tight !text-white
              sm:text-4xl lg:text-5xl">

              Upcoming International{" "}

              <span className="text-[#86E3CD]">

                Conference 2025

              </span>

            </h1>


            <div className="mx-auto mt-5 h-[3px]
              w-12 rounded-full bg-[#86E3CD]"
            />

          </div>


          {/* =====================================
                    CONFERENCE CAROUSEL
          ===================================== */}

          <div className="conference-carousel-content
            mx-auto w-full max-w-6xl">


            {isLoading ? (

              <div className="grid grid-cols-1 gap-5
                sm:grid-cols-2 lg:grid-cols-3">

                {[1, 2, 3].map((item) => (

                  <Skeleton
                    key={item}
                    className="h-[265px] rounded-xl
                    bg-white/15"
                  />

                ))}

              </div>

            ) : upcomingConferences.length > 0 && (

              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="relative mx-auto w-full px-5
                sm:px-7 md:px-9"
              >

                <CarouselContent className="-ml-4
                  items-stretch">


                  {upcomingConferences
                    .slice(0, 6)
                    .map((conference) => (

                      <CarouselItem
                        key={conference.id}
                        className="basis-full pl-4
                        sm:basis-1/2 lg:basis-1/3"
                      >

                        <div className="h-full p-1">

                          <Card className="group/card relative
                            flex h-full min-w-0 flex-col
                            overflow-hidden rounded-xl
                            border border-white/20
                            bg-white text-center
                            text-[#10343A] shadow-lg
                            transition-all duration-500
                            ease-out
                            motion-safe:hover:-translate-y-1
                            hover:shadow-xl">


                            {/* CONFERENCE LOGO */}

                            <div className="flex flex-col
                              items-center px-5 pb-4 pt-5">


                              <div className="flex h-[100px]
                                w-full items-center
                                justify-center rounded-lg
                                bg-[#F5FAF9] p-3">

                                <Image
                                  src={
                                    conference.imageSrc ||
                                    "https://placehold.co/100x100.png"
                                  }
                                  alt={conference.shortTitle}
                                  width={100}
                                  height={100}
                                  data-ai-hint="logo brand"
                                  className="h-20 w-24
                                  object-contain
                                  transition-transform
                                  duration-500 ease-out
                                  motion-safe:group-hover/card:scale-105"
                                />

                              </div>


                              {/* CONFERENCE TITLE */}

                              <h4 className="mt-4 min-h-[60px]
                                line-clamp-3 text-sm
                                font-bold leading-5
                                text-[#10343A]
                                transition-colors duration-300
                                group-hover/card:text-[#0F766E]">

                                {conference.title}

                              </h4>

                            </div>


                            {/* DATE AND LOCATION */}

                            <div className="mt-auto border-t
                              border-[#E5EEEC]
                              bg-[#F8FBFA] px-4 py-4">


                              <div className="flex items-center
                                justify-center gap-2 text-sm
                                font-semibold text-[#0F766E]">

                                <Calendar
                                  className="h-4 w-4 shrink-0"
                                  aria-hidden="true"
                                />

                                <span>
                                  {conference.date}
                                </span>

                              </div>


                              <div className="mt-2 flex
                                items-center justify-center
                                gap-2 text-sm text-[#52676B]">

                                <Image
                                  src="/gps-tracker.gif"
                                  alt="Location"
                                  width={24}
                                  height={24}
                                  unoptimized
                                  className="shrink-0"
                                />

                                <span className="min-w-0
                                  break-words">

                                  {conference.location}

                                </span>

                              </div>

                            </div>


                            {/* HOVER BOTTOM BORDER */}

                            <div
                              aria-hidden="true"
                              className="pointer-events-none
                              absolute bottom-0 left-0
                              h-[3px] w-0 bg-[#0F766E]
                              transition-all duration-500
                              group-hover/card:w-full"
                            />

                          </Card>

                        </div>

                      </CarouselItem>

                    ))}

                </CarouselContent>


                {/* CAROUSEL NAVIGATION */}

                <CarouselPrevious
                  className="absolute left-0 top-1/2
                  h-9 w-9 -translate-y-1/2
                  rounded-full border border-white/40
                  !bg-white/90 !text-[#10343A]
                  shadow-md transition-all duration-300
                  hover:!bg-[#86E3CD]
                  motion-safe:hover:scale-110
                  md:h-11 md:w-11"
                />

                <CarouselNext
                  className="absolute right-0 top-1/2
                  h-9 w-9 -translate-y-1/2
                  rounded-full border border-white/40
                  !bg-white/90 !text-[#10343A]
                  shadow-md transition-all duration-300
                  hover:!bg-[#86E3CD]
                  motion-safe:hover:scale-110
                  md:h-11 md:w-11"
                />

              </Carousel>

            )}

          </div>

        </div>

      </section>


      {/* =====================================
                MAIN CONFERENCE SECTION
      ===================================== */}

      <section className="w-full bg-[#F5FAF9]
        py-8 md:py-12">

        <div className="container mx-auto max-w-7xl
          px-5 md:px-6">

          <div className="grid grid-cols-1
            items-start gap-7
            lg:grid-cols-12 lg:gap-8">


            {/* =====================================
                      MAIN CONFERENCE LIST
            ===================================== */}

            <div className="min-w-0 lg:col-span-8">


              {/* SECTION HEADING */}

              <div className="mb-6">

                <div className="flex items-center gap-2">

                  <span className="h-[2px] w-6
                    bg-[#0F766E]"
                  />

                  <span className="text-xs font-semibold
                    uppercase tracking-wider
                    text-[#0F766E]">

                    Conference Directory

                  </span>

                </div>


                <h2 className="mt-3 text-2xl font-bold
                  tracking-tight text-[#10343A]
                  sm:text-3xl">

                  Upcoming{" "}

                  <span className="text-[#0F766E]">

                    Conferences

                  </span>

                </h2>


                <div className="mt-3 h-[3px] w-10
                  rounded-full bg-[#0F766E]"
                />

              </div>


              {/* CONFERENCE LIST */}

              <div className="space-y-4">


                {isLoading ? (

                  [...Array(5)].map((_, i) => (

                    <Card
                      key={i}
                      className="rounded-xl border
                      border-[#D5E5E2] bg-white p-4"
                    >

                      <div className="flex items-center
                        gap-4">

                        <Skeleton className="h-24 w-24
                          shrink-0 rounded-lg
                          bg-[#E5F1EE]"
                        />

                        <div className="flex-1 space-y-3">

                          <Skeleton className="h-4 w-3/4
                            bg-[#E5F1EE]"
                          />

                          <Skeleton className="h-3 w-1/2
                            bg-[#E5F1EE]"
                          />

                          <Skeleton className="h-3 w-1/3
                            bg-[#E5F1EE]"
                          />

                        </div>

                      </div>

                    </Card>

                  ))

                ) : paginatedConferences.length > 0 ? (

                  paginatedConferences.map((conference) => (

                    <Card
                      key={conference.id}
                      className="group/card relative
                      min-w-0 overflow-hidden rounded-xl
                      border border-[#D5E5E2] bg-white
                      shadow-sm transition-all duration-500
                      ease-out
                      motion-safe:hover:-translate-y-1
                      hover:border-[#0F766E]/40
                      hover:shadow-md"
                    >


                      <div className="flex flex-col
                        items-center gap-4 p-4
                        sm:flex-row sm:items-center
                        sm:gap-5 md:p-5">


                        {/* CONFERENCE LOGO */}

                        <div className="flex h-[110px]
                          w-[125px] shrink-0 items-center
                          justify-center overflow-hidden
                          rounded-lg border
                          border-[#E5EEEC]
                          bg-[#F5FAF9] p-3
                          sm:h-[115px] sm:w-[115px]">

                          <Image
                            src={
                              conference.imageSrc ||
                              "https://placehold.co/120x120.png"
                            }
                            alt={conference.shortTitle}
                            width={120}
                            height={120}
                            data-ai-hint="logo brand"
                            className="h-full w-full
                            object-contain
                            transition-transform
                            duration-500 ease-in-out
                            motion-safe:group-hover/card:scale-105"
                          />

                        </div>


                        {/* CONFERENCE INFORMATION */}

                        <div className="flex min-w-0 flex-1
                          flex-col text-center sm:text-left">


                          <h4 className="text-base font-bold
                            leading-6 text-[#10343A]
                            transition-colors duration-300
                            group-hover/card:text-[#0F766E]
                            [overflow-wrap:anywhere]">

                            <Link
                              href={`/conference/${conference.id}`}
                            >

                              {conference.title}

                            </Link>

                          </h4>


                          {/* DATE */}

                          <p className="mt-3 flex items-center
                            justify-center gap-2 text-sm
                            font-semibold text-[#0F766E]
                            sm:justify-start">

                            <Calendar className="h-4 w-4
                              shrink-0"
                              aria-hidden="true"
                            />

                            <span>
                              {conference.date}
                            </span>

                          </p>


                          {/* LOCATION */}

                          <p className="mt-2 flex items-center
                            justify-center gap-2
                            text-sm text-[#52676B]
                            sm:justify-start">

                            <Image
                              src="/gps-tracker.gif"
                              alt="Location"
                              width={24}
                              height={24}
                              unoptimized
                              className="shrink-0"
                            />

                            <span className="min-w-0
                              break-words">

                              {conference.location}

                            </span>

                          </p>

                        </div>


                        {/* VIEW DETAILS BUTTON */}

                        <div className="flex shrink-0
                          items-center justify-center">

                          <Link
                            href={`/conference/${conference.id}`}
                            className="group/btn inline-flex
                            w-fit max-w-full items-center
                            justify-center gap-2
                            rounded-lg border
                            border-[#BBDDD5]
                            bg-[#E5F4EF] px-4 py-2.5
                            text-xs font-semibold
                            !text-[#0F766E]
                            transition-all duration-300
                            hover:border-[#0F766E]
                            hover:!bg-[#0F766E]
                            hover:!text-white"
                          >

                            <Eye
                              className="h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />

                            View Details

                          </Link>

                        </div>

                      </div>


                      {/* ANIMATED LEFT BORDER */}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none
                        absolute left-0 top-0 h-0
                        w-[3px] bg-[#0F766E]
                        transition-all duration-500
                        group-hover/card:h-full"
                      />

                    </Card>

                  ))

                ) : (

                  <div className="rounded-xl border
                    border-[#D5E5E2] bg-white
                    px-5 py-12 text-center">


                    <div className="mx-auto flex h-16
                      w-16 items-center justify-center
                      rounded-full bg-[#D1F2E8]
                      text-[#0F766E]">

                      <Calendar
                        size={28}
                        aria-hidden="true"
                      />

                    </div>


                    <p className="mx-auto mt-4
                      max-w-md text-sm leading-7
                      text-[#52676B]">

                      No upcoming conferences found.
                      Please check back later.

                    </p>

                  </div>

                )}

              </div>


              {/* =====================================
                        PAGINATION SECTION
              ===================================== */}

              {upcomingConferences.length > 0 && (

                <div className="mt-6 rounded-xl border
                  border-[#D5E5E2] bg-white
                  p-4 shadow-sm">


                  <div className="flex flex-col
                    items-center justify-between
                    gap-4 xl:flex-row">


                    {/* CONFERENCE COUNT */}

                    <div className="text-center
                      text-xs leading-6 text-[#52676B]
                      sm:text-sm xl:text-left">

                      Showing{" "}

                      <span className="font-semibold
                        text-[#0F766E]">

                        {paginatedConferences.length}

                      </span>

                      {" "}of{" "}

                      <span className="font-semibold
                        text-[#0F766E]">

                        {upcomingConferences.length}

                      </span>

                      {" "}conferences.

                    </div>


                    {/* PAGINATION CONTROLS */}

                    <div className="flex flex-wrap
                      items-center justify-center gap-3">


                      {/* ROWS PER PAGE */}

                      <div className="flex items-center
                        gap-2">

                        <p className="whitespace-nowrap
                          text-xs font-medium
                          text-[#52676B]">

                          Rows per page

                        </p>

                        <Select
                          value={`${rowsPerPage}`}
                          onValueChange={(value) => {
                            setRowsPerPage(Number(value));
                            setCurrentPage(1);
                          }}
                        >

                          <SelectTrigger
                            className="h-9 w-[65px]
                            rounded-lg border-[#D5E5E2]
                            bg-[#F5FAF9] text-sm
                            text-[#10343A]"
                          >

                            <SelectValue
                              placeholder={`${rowsPerPage}`}
                            />

                          </SelectTrigger>

                          <SelectContent side="top">

                            {[5, 10, 20, 30].map(
                              (pageSize) => (

                                <SelectItem
                                  key={pageSize}
                                  value={`${pageSize}`}
                                >

                                  {pageSize}

                                </SelectItem>

                              )
                            )}

                          </SelectContent>

                        </Select>

                      </div>


                      {/* CURRENT PAGE */}

                      <div className="whitespace-nowrap
                        text-xs font-medium
                        text-[#10343A] sm:text-sm">

                        Page {currentPage} of {totalPages}

                      </div>


                      {/* PREVIOUS AND NEXT */}

                      <div className="flex items-center
                        gap-2">

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setCurrentPage(
                              (prev) =>
                                Math.max(prev - 1, 1)
                            )
                          }
                          disabled={currentPage === 1}
                          className="h-9 gap-1 rounded-lg
                          border-[#D5E5E2]
                          bg-white text-xs
                          !text-[#0F766E]
                          transition-colors duration-300
                          hover:bg-[#E5F4EF]
                          disabled:opacity-40"
                        >

                          <ChevronLeft size={15} />

                          Previous

                        </Button>


                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setCurrentPage(
                              (prev) =>
                                Math.min(
                                  prev + 1,
                                  totalPages
                                )
                            )
                          }
                          disabled={
                            currentPage === totalPages
                          }
                          className="h-9 gap-1 rounded-lg
                          border-[#0F766E]
                          !bg-[#0F766E]
                          text-xs !text-white
                          transition-colors duration-300
                          hover:!bg-[#115E59]
                          disabled:opacity-40"
                        >

                          Next

                          <ChevronRight size={15} />

                        </Button>

                      </div>

                    </div>

                  </div>

                </div>

              )}

            </div>


            {/* =====================================
                         SIDEBAR
            ===================================== */}

            <aside className="min-w-0 space-y-5
              lg:col-span-4">


              {/* =====================================
                         INDEXED BY
              ===================================== */}

              <Card className="overflow-hidden
                rounded-xl border border-[#D5E5E2]
                bg-white shadow-sm">


                {/* CARD HEADER */}

                <CardHeader className="border-b
                  border-[#D5E5E2]
                  bg-[#E5F4EF] px-5 py-4
                  text-center">

                  <CardTitle className="text-lg
                    font-bold tracking-tight
                    text-[#10343A]">

                    Indexed By

                  </CardTitle>

                  <div className="mx-auto mt-2 h-[2px]
                    w-8 rounded-full bg-[#0F766E]"
                  />

                </CardHeader>


                {/* INDEXING LOGOS */}

                <CardContent className="p-4">

                  <div className="grid grid-cols-2
                    gap-3">

                    {indexingLogos.map((logo) => (

                      <div
                        key={logo.src}
                        className="group flex h-[80px]
                        min-w-0 items-center
                        justify-center overflow-hidden
                        rounded-lg border
                        border-[#E5EEEC]
                        bg-white p-3
                        transition-all duration-300
                        hover:border-[#0F766E]/40
                        hover:bg-[#F5FAF9]
                        hover:shadow-sm"
                      >

                        <Image
                          src={logo.src}
                          width={120}
                          height={50}
                          alt={logo.alt}
                          data-ai-hint={logo.hint}
                          className="h-full w-full
                          max-h-[50px] object-contain
                          transition-transform
                          duration-500 ease-in-out
                          motion-safe:group-hover:scale-105"
                        />

                      </div>

                    ))}

                  </div>

                </CardContent>

              </Card>


              {/* =====================================
                    LIFE SCIENCE CONFERENCES
              ===================================== */}

              <Card className="group relative
                overflow-hidden rounded-xl border-0
                bg-gradient-to-br from-[#10343A]
                via-[#105653] to-[#0F766E]
                p-6 text-center text-white shadow-sm">


                {/* DECORATIVE ELEMENTS */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none
                  absolute -right-12 -top-12
                  h-40 w-40 rounded-full
                  border border-white/10
                  transition-transform duration-700
                  motion-safe:group-hover:scale-125"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none
                  absolute -bottom-16 -left-12
                  h-44 w-44 rounded-full
                  border border-white/10"
                />


                <div className="relative z-10">


                  <h3 className="text-xl font-bold
                    leading-tight !text-white">

                    Life Science{" "}

                    <span className="text-[#86E3CD]">

                      Conferences

                    </span>

                  </h3>


                  <div className="mx-auto mt-3
                    h-[2px] w-10 rounded-full
                    bg-[#86E3CD]"
                  />


                  {/* ORIGINAL VISIT NOW BUTTON */}

                  <Button
                    variant="outline"
                    className="group/btn mt-5 h-auto
                    w-fit rounded-lg
                    border-transparent
                    !bg-[#86E3CD]
                    px-5 py-2.5 text-sm
                    font-semibold !text-[#10343A]
                    transition-all duration-300
                    motion-safe:hover:-translate-y-1
                    hover:!bg-white hover:shadow-md"
                  >

                    Visit Now

                    <ArrowRight
                      className="ml-2 h-4 w-4
                      transition-transform duration-300
                      motion-safe:group-hover/btn:translate-x-1"
                      aria-hidden="true"
                    />

                  </Button>

                </div>

              </Card>


              {/* =====================================
                      ORIGINAL SIDEBAR FORM
              ===================================== */}

              <div className="min-w-0 overflow-hidden
                rounded-xl border border-[#D5E5E2]
                bg-white shadow-sm">

                <ConferenceSidebarForm />

              </div>

            </aside>

          </div>

        </div>

      </section>

    </div>

  );

}