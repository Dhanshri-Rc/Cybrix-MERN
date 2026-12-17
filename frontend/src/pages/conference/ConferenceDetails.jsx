import DOMPurify from "dompurify";
import { useParams } from "react-router-dom";
import * as React from "react";
import { useEffect, useState, Suspense } from "react";

import { getConferenceById } from "@/services/conferenceService";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

import Image from "@/compat/image";
import Link from "@/compat/link";

import {
  Calendar,
  MapPin,
  Download,
  CheckCircle,
  ChevronRight,
  FileText,
  Info,
  Users,
  Banknote,
  Hotel,
  Clock,
  ListTree,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { RenderHtmlContent } from "@/components/ui/render-html-content";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";


// ==========================================
// LOADING SKELETON
// ==========================================

function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-[#F5FAF9]">

      <div className="bg-[#E5F1EE] px-5 py-10 md:py-14">

        <div className="mx-auto flex max-w-6xl
          flex-col items-center space-y-5">

          <Skeleton className="h-28 w-28 rounded-xl
            bg-[#D1E5E0]" />

          <Skeleton className="h-9 w-3/4
            bg-[#D1E5E0]" />

          <Skeleton className="h-7 w-2/3
            bg-[#D1E5E0]" />

          <Skeleton className="h-5 w-1/2
            bg-[#D1E5E0]" />

        </div>

      </div>

      <div className="container mx-auto grid max-w-7xl
        gap-6 px-5 py-8 lg:grid-cols-12">

        <div className="space-y-5 lg:col-span-8">

          <Skeleton className="h-64 w-full
            rounded-xl bg-[#E5F1EE]" />

          <Skeleton className="h-40 w-full
            rounded-xl bg-[#E5F1EE]" />

          <Skeleton className="h-48 w-full
            rounded-xl bg-[#E5F1EE]" />

        </div>

        <div className="space-y-5 lg:col-span-4">

          <Skeleton className="h-56 w-full
            rounded-xl bg-[#E5F1EE]" />

          <Skeleton className="h-48 w-full
            rounded-xl bg-[#E5F1EE]" />

        </div>

      </div>

    </div>
  );
}


// ==========================================
// CONFERENCE DETAILS CLIENT
// ==========================================

function ConferenceDetailClient({ conferenceId }) {

  const [conference, setConference] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const { toast } = useToast();


  // ORIGINAL API FETCHING LOGIC

  useEffect(() => {

    const fetchConference = async () => {

      if (!conferenceId) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);

      try {

        const result = await getConferenceById(conferenceId);

        if (result.success && result.conference) {

          setConference(result.conference);

        } else {

          toast({
            title: "Error",
            description: result.message,
            variant: "destructive",
          });

        }

      } catch (error) {

        toast({
          title: "Error",
          description: "Could not fetch conference details.",
          variant: "destructive",
        });

      } finally {

        setIsLoading(false);

      }

    };

    fetchConference();

  }, [conferenceId, toast]);


  // LOADING STATE

  if (isLoading) {
    return <LoadingSkeleton />;
  }


  // CONFERENCE NOT FOUND

  if (!conference) {
    return (
      <section className="flex min-h-[400px]
        items-center justify-center bg-[#F5FAF9]
        px-5 py-12">

        <div className="mx-auto max-w-lg text-center">

          <div className="mx-auto flex h-20 w-20
            items-center justify-center rounded-full
            bg-[#D1F2E8] text-[#0F766E]">

            <Calendar size={34} />

          </div>

          <h1 className="mt-5 text-2xl font-bold
            tracking-tight text-[#10343A]">

            Conference Not Found

          </h1>

          <p className="mt-3 text-sm leading-7
            text-[#52676B]">

            The conference you are looking for does not
            exist or could not be loaded.

          </p>

        </div>

      </section>
    );
  }


  // ==========================================
  // ORIGINAL TRACKS RENDERING LOGIC
  // ==========================================

  const renderTracksAsCards = (text) => {

    if (!text) {
      return (
        <p className="text-muted-foreground">
          Not available.
        </p>
      );
    }

    if (typeof window === "undefined") {
      return (
        <p className="text-muted-foreground">
          Loading...
        </p>
      );
    }

    const parser = new DOMParser();

    const doc = parser.parseFromString(
      text,
      "text/html"
    );

    const items = Array.from(doc.body.children)
      .map((element) => element.textContent?.trim())
      .filter(Boolean);

    if (items.length === 0) {
      return (
        <p className="text-muted-foreground">
          Not available.
        </p>
      );
    }

    return (
      <div className="grid grid-cols-1 gap-3
        sm:grid-cols-2">

        {items.map((item, index) => (

          <div
            key={index}
            className="group flex min-w-0 items-center
            gap-3 rounded-lg border border-[#D5E5E2]
            bg-[#F5FAF9] p-4 transition-all duration-300
            hover:border-[#0F766E]/40 hover:shadow-sm"
          >

            <div className="flex h-10 w-10 shrink-0
              items-center justify-center rounded-lg
              bg-[#D1F2E8] text-[#0F766E]
              transition-colors duration-300
              group-hover:bg-[#0F766E]
              group-hover:text-white">

              <ListTree size={19} />

            </div>

            <span className="min-w-0 break-words
              text-sm font-medium leading-6
              text-[#10343A]">

              {item}

            </span>

          </div>

        ))}

      </div>
    );
  };


  // ==========================================
  // BACKEND RICH CONTENT
  // ==========================================

  const renderRichContent = (htmlContent) => {

    if (!htmlContent) {
      return (
        <p className="text-muted-foreground">
          Not available.
        </p>
      );
    }

    return (
      <div
        className="conference-rich-content
        min-w-0 max-w-none break-words"
        dangerouslySetInnerHTML={{
          __html: DOMPurify.sanitize(htmlContent),
        }}
      />
    );
  };


  // ==========================================
  // REGISTRATION TABLE
  // ==========================================

  const RenderRegistrationTable = ({ htmlContent }) => {

    if (!htmlContent || typeof window === "undefined") {
      return (
        <p className="text-muted-foreground">
          Not available.
        </p>
      );
    }

    const parser = new DOMParser();

    const doc = parser.parseFromString(
      htmlContent,
      "text/html"
    );

    const table = doc.querySelector("table");

    if (!table) {
      return (
        <div className="conference-rich-content">
          <RenderHtmlContent htmlContent={htmlContent} />
        </div>
      );
    }

    const headers = Array.from(
      table.querySelectorAll("thead th")
    ).map((th) => th.textContent);

    const rows = Array.from(
      table.querySelectorAll("tbody tr")
    ).map((tr) =>
      Array.from(tr.querySelectorAll("td"))
        .map((td) => td.innerHTML)
    );

    return (
      <div className="w-full overflow-x-auto
        rounded-lg border border-[#D5E5E2]">

        <Table className="w-full min-w-[450px]">

          <TableHeader>

            <TableRow className="border-[#D5E5E2]
              bg-[#10343A] hover:bg-[#10343A]">

              {headers.map((header, index) => (

                <TableHead
                  key={index}
                  className="h-12 whitespace-nowrap
                  px-4 text-sm font-semibold
                  !text-white"
                >

                  {header}

                </TableHead>

              ))}

            </TableRow>

          </TableHeader>

          <TableBody>

            {rows.map((row, rowIndex) => (

              <TableRow
                key={rowIndex}
                className="border-[#E5EEEC]
                even:bg-[#F5FAF9]
                transition-colors duration-300
                hover:bg-[#E5F4EF]"
              >

                {row.map((cell, cellIndex) => (

                  <TableCell
                    key={cellIndex}
                    className={cn(
                      "px-4 py-3.5 text-sm leading-6",
                      cellIndex === 0
                        ? "font-semibold text-[#10343A]"
                        : "text-[#52676B]"
                    )}
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(cell),
                    }}
                  />

                ))}

              </TableRow>

            ))}

          </TableBody>

        </Table>

      </div>
    );
  };


  // ==========================================
  // COMMITTEE MEMBERS
  // ==========================================

  const RenderCommittee = ({ htmlContent }) => {

    const [members, setMembers] = React.useState([]);
    const [cleanedHtml, setCleanedHtml] = React.useState(null);

    React.useEffect(() => {

      if (!htmlContent || typeof window === "undefined") {
        return;
      }

      const parser = new DOMParser();

      const doc = parser.parseFromString(
        htmlContent,
        "text/html"
      );

      const newMembers = [];
      const elementsToRemove = [];

      doc.body.childNodes.forEach((node, index) => {

        if (
          node.nodeType === Node.ELEMENT_NODE &&
          node.tagName.toLowerCase() === "figure"
        ) {

          const figure = node;
          const img = figure.querySelector("img");
          const nextNode = doc.body.childNodes[index + 1];

          if (
            img &&
            nextNode &&
            nextNode.nodeType === Node.ELEMENT_NODE &&
            nextNode.tagName.toLowerCase() === "p"
          ) {

            const name =
              nextNode.textContent?.trim() ||
              "Name not found";

            newMembers.push({
              src: img.src,
              name,
            });

            elementsToRemove.push(figure);
            elementsToRemove.push(nextNode);

          }

        }

      });

      elementsToRemove.forEach((el) => el.remove());

      setCleanedHtml(doc.body.innerHTML);
      setMembers(newMembers);

    }, [htmlContent]);


    if (!htmlContent) {
      return (
        <p className="text-muted-foreground">
          Not available.
        </p>
      );
    }

    return (
      <>

        {members.length > 0 && (

          <div className="grid grid-cols-1
            items-stretch gap-4 py-3
            min-[420px]:grid-cols-2
            xl:grid-cols-3">

            {members.map((member, index) => (

              <Card
                key={index}
                className="group/member relative flex
                h-full min-w-0 flex-col items-center
                overflow-hidden rounded-lg border
                border-[#D5E5E2] bg-white
                px-4 py-5 text-center shadow-sm
                transition-all duration-500
                motion-safe:hover:-translate-y-1
                hover:border-[#0F766E]/40
                hover:shadow-md"
              >

                {/* MEMBER IMAGE */}

                <div className="relative h-24 w-24
                  shrink-0 overflow-hidden rounded-full
                  ring-4 ring-[#E5F4EF]
                  transition-all duration-500
                  group-hover/member:ring-[#BBDDD5]">

                  <Image
                    src={member.src}
                    alt={member.name}
                    data-ai-hint="person portrait"
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover
                    transition-transform duration-700
                    ease-in-out
                    motion-safe:group-hover/member:scale-110"
                  />

                </div>

                {/* MEMBER NAME */}

                <CardContent className="mt-4 w-full p-0">

                  <h4 className="break-words text-sm
                    font-semibold leading-6
                    text-[#10343A]
                    transition-colors duration-300
                    group-hover/member:text-[#0F766E]">

                    {member.name}

                  </h4>

                </CardContent>

                <div
                  aria-hidden="true"
                  className="pointer-events-none
                  absolute bottom-0 left-0 h-[3px]
                  w-0 bg-[#0F766E]
                  transition-all duration-500
                  group-hover/member:w-full"
                />

              </Card>

            ))}

          </div>

        )}

        {cleanedHtml && cleanedHtml.trim() !== "" && (

          <div className="conference-rich-content mt-4">

            <RenderHtmlContent htmlContent={cleanedHtml} />

          </div>

        )}

        {members.length === 0 &&
          (!cleanedHtml || cleanedHtml.trim() === "") && (

            <div className="conference-rich-content">

              <RenderHtmlContent htmlContent={htmlContent} />

            </div>

          )}

      </>
    );
  };


  // ==========================================
  // ORIGINAL PAPER CATEGORY LOGIC
  // ==========================================

  const getPaperCategoryLabel = (id) => {

    const map = {
      full_paper: "Full Paper",
      abstract: "Abstract",
      poster: "Poster",
      case_study: "Case Study",
    };

    return map[id] || id;
  };


  // ORIGINAL SUBMISSION DATE LOGIC

  const today = new Date();

  const submissionEndDate = new Date(
    conference.submissionEndDate
  );

  const isCallForPapersOpen = submissionEndDate >= today;


  // ==========================================
  // CONTENT SECTION DESIGN
  // ==========================================

  const EyecatchyCard = ({
    icon: Icon,
    title,
    children,
    className,
  }) => (

    <section
      className={cn(
        "group/content min-w-0 rounded-xl border border-[#D5E5E2] bg-white px-5 py-6 transition-shadow duration-500 hover:shadow-sm md:px-7",
        className
      )}
    >

      {title && (

        <div className="mb-5">

          <div className="flex items-center gap-3">

            <Icon
              size={23}
              strokeWidth={1.8}
              className="shrink-0 text-[#0F766E]
              transition-transform duration-300
              motion-safe:group-hover/content:scale-110"
            />

            <h2 className="text-lg font-bold
              tracking-tight text-[#10343A]
              sm:text-xl">

              {title}

            </h2>

          </div>

          {/* SECTION DIVIDER */}

          <div className="relative mt-4 h-px
            w-full bg-[#E5EEEC]">

            <div className="absolute left-0 top-0
              h-[3px] w-10 rounded-full
              bg-[#0F766E] transition-all duration-500
              group-hover/content:w-20" />

          </div>

        </div>

      )}

      {children}

    </section>

  );


  // ==========================================
  // IMPORTANT DATES
  // ==========================================

  const ImportantDates = () => {

    const dates = [
      {
        label: "Abstract Submission Deadline",
        value: conference.submissionEndDate,
      },
      {
        label: "Full Paper Submission Deadline",
        value: conference.fullPaperSubmissionDeadline,
      },
      {
        label: "Registration Deadline",
        value: conference.registrationDeadline,
      },
    ].filter((d) => d.value);

    if (dates.length === 0) return null;

    return (

      <Card className="overflow-hidden rounded-xl
        border border-[#D5E5E2] bg-white shadow-sm">

        {/* SIDEBAR HEADER */}

        <CardHeader className="space-y-0
          bg-[#10343A] px-5 py-4">

          <CardTitle className="flex items-center gap-3
            text-base font-semibold !text-white
            sm:text-lg">

            <Clock
              size={21}
              className="shrink-0 text-[#86E3CD]"
            />

            Important Dates

          </CardTitle>

        </CardHeader>


        {/* TIMELINE STYLE DATES */}

        <CardContent className="p-5">

          <div className="relative ml-2
            border-l border-[#BBDDD5] pl-5">

            {dates.map((d, index) => (

              <div
                key={d.label}
                className={`group/date relative
                  ${
                    index < dates.length - 1
                      ? "pb-6"
                      : ""
                  }`}
              >

                {/* TIMELINE DOT */}

                <span className="absolute -left-[26px]
                  top-1.5 h-2.5 w-2.5 rounded-full
                  border-2 border-white bg-[#0F766E]
                  ring-2 ring-[#D1F2E8]
                  transition-all duration-300
                  group-hover/date:ring-[#86E3CD]" />

                <p className="text-sm font-semibold
                  leading-6 text-[#10343A]">

                  {d.label}

                </p>

                <p className="mt-1 text-sm font-medium
                  text-[#0F766E]">

                  {d.value
                    ? format(new Date(d.value), "do MMMM yyyy")
                    : ""}

                </p>

              </div>

            ))}

          </div>

        </CardContent>

      </Card>

    );
  };


  // ==========================================
  // MAIN PAGE DESIGN
  // ==========================================

  return (

    <div className="bg-[#F5FAF9]">


      {/* =====================================
                    HERO SECTION
      ===================================== */}

      <section
        data-hero
        className="group/hero relative w-full
        overflow-hidden bg-[#10343A] text-white"
      >

        {/* BACKGROUND IMAGE */}

        <div className="absolute inset-0 overflow-hidden">

          <Image
            src="/photo-1540575467063-178a50c2df87.jpg"
            alt="Conference background"
            data-ai-hint="conference audience"
            fill
            className="object-cover object-center
            transition-transform duration-[1500ms]
            ease-in-out
            motion-safe:group-hover/hero:scale-105"
          />

        </div>


        {/* HERO OVERLAY */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0
          bg-gradient-to-b from-[#092F35]/65
          via-[#092F35]/75 to-[#092F35]/85
          transition-opacity duration-700
          group-hover/hero:opacity-95"
        />


        <div className="container relative z-10
          mx-auto max-w-7xl px-5 pt-5
          md:px-6 md:pt-7">


          {/* BREADCRUMBS */}

          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center
            gap-1.5 text-xs leading-6
            text-white/80 sm:text-sm"
          >

            <Link
              href="/"
              className="transition-colors duration-300
              hover:text-[#86E3CD]"
            >
              Home
            </Link>

            <ChevronRight
              size={14}
              className="shrink-0"
            />

            <Link
              href="/conference"
              className="transition-colors duration-300
              hover:text-[#86E3CD]"
            >
              Conferences
            </Link>

            <ChevronRight
              size={14}
              className="shrink-0"
            />

            <span className="break-words font-medium
              text-[#86E3CD]">

              {conference.shortTitle}

            </span>

          </nav>


          {/* CENTERED HERO CONTENT */}

          <div className="mx-auto flex max-w-5xl
            flex-col items-center px-2 pb-10
            pt-7 text-center md:pb-14 md:pt-9">


            {/* CONFERENCE LOGO */}

            <div className="conference-event-logo
              group/logo relative flex h-28 w-28
              shrink-0 items-center justify-center
              overflow-hidden rounded-xl
              bg-white p-3 shadow-lg
              ring-4 ring-white/15
              transition-all duration-500 ease-out
              motion-safe:hover:-translate-y-1
              hover:shadow-xl
              hover:ring-white/30
              sm:h-32 sm:w-32 md:h-36 md:w-36">

              <Image
                src={
                  conference.imageSrc ||
                  "https://placehold.co/200x200.png"
                }
                alt={`${conference.shortTitle} logo`}
                width={200}
                height={200}
                data-ai-hint="logo brand"
                className="h-full w-full object-contain
                transition-transform duration-700
                ease-in-out
                motion-safe:group-hover/logo:scale-105"
              />

            </div>


            {/* CONFERENCE TITLE */}

            <h1 className="conference-event-title
              mt-5 max-w-5xl break-words text-2xl
              font-bold leading-tight tracking-tight
              !text-white sm:text-3xl
              md:text-4xl lg:text-[42px]">

              {conference.title}

            </h1>


            {/* DECORATIVE DIVIDER */}

            <div className="mt-4 h-[3px] w-12
              rounded-full bg-[#86E3CD]
              transition-all duration-500
              group-hover/hero:w-20" />


            {/* DATE AND LOCATION */}

            <div className="conference-event-meta
              mt-5 flex flex-wrap items-center
              justify-center gap-x-6 gap-y-3
              text-sm font-medium text-white/95
              md:text-base">

              {/* DATE */}

              <div className="flex max-w-full
                items-center justify-center gap-2">

                <Calendar
                  size={19}
                  className="shrink-0 text-[#86E3CD]"
                />

                <span className="break-words">

                  {conference.date}

                </span>

              </div>

              {/* SEPARATOR */}

              <span
                aria-hidden="true"
                className="hidden h-5 w-px
                bg-white/30 sm:block"
              />

              {/* LOCATION */}

              <div className="flex max-w-full
                items-center justify-center gap-2">

                <MapPin
                  size={19}
                  className="shrink-0 text-[#86E3CD]"
                />

                <span className="min-w-0 break-words">

                  {conference.location}

                </span>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
               CONFERENCE ACTION BUTTONS
      ===================================== */}

      <section className="relative z-10 w-full
        border-b border-[#D5E5E2] bg-white
        py-4 shadow-sm md:py-5">

        <div className="container mx-auto max-w-7xl
          px-5 md:px-6">

          <div className="conference-action-content
            flex flex-wrap items-center
            justify-center gap-3 sm:gap-4">


            {/* ABSTRACT SUBMISSION */}

            <Button
              asChild
              variant="outline"
              disabled={!isCallForPapersOpen}
              className="group/btn h-auto w-fit
              max-w-full items-center justify-center
              gap-2 whitespace-normal rounded-lg
              border-[#0F766E]
              !bg-[#0F766E] px-5 py-3
              text-xs font-semibold !text-white
              transition-all duration-300
              motion-safe:hover:-translate-y-1
              hover:!bg-[#115E59]
              hover:shadow-md
              disabled:opacity-50 sm:text-sm"
            >

              <Link href="/submit-journal">

                <FileText
                  size={17}
                  className="shrink-0
                  transition-transform duration-300
                  motion-safe:group-hover/btn:scale-110"
                />

                Abstract Submission

              </Link>

            </Button>


            {/* DOWNLOAD BROCHURE */}

            <Button
              asChild
              variant="outline"
              disabled={!conference.paperTemplateUrl}
              className="group/btn h-auto w-fit
              max-w-full items-center justify-center
              gap-2 whitespace-normal rounded-lg
              border-[#0F766E] bg-white
              px-5 py-3 text-xs font-semibold
              !text-[#0F766E] transition-all duration-300
              motion-safe:hover:-translate-y-1
              hover:bg-[#E5F4EF]
              hover:shadow-md
              disabled:opacity-50 sm:text-sm"
            >

              <a
                href={conference.paperTemplateUrl}
                target="_blank"
                rel="noopener noreferrer"
              >

                <Download
                  size={17}
                  className="shrink-0
                  transition-transform duration-300
                  motion-safe:group-hover/btn:translate-y-0.5"
                />

                Download Brochure

              </a>

            </Button>

          </div>

        </div>

      </section>


      {/* =====================================
                  MAIN CONTENT SECTION
      ===================================== */}

      <section className="w-full bg-[#F5FAF9]
        py-7 md:py-10">

        <div className="container mx-auto grid
          max-w-7xl grid-cols-1 items-start
          gap-6 px-5 md:px-6
          lg:grid-cols-12 lg:gap-8">


          {/* =====================================
                       MAIN CONTENT
          ===================================== */}

          <main className="min-w-0 space-y-5
            lg:col-span-8">


            {/* ABOUT THE CONFERENCE */}

            <EyecatchyCard
              icon={Info}
              title="About the Conference"
            >

              {renderRichContent(
                conference.aboutConference
              )}

            </EyecatchyCard>


            {/* =====================================
                    CONFERENCE COMMITTEES
            ===================================== */}

            <EyecatchyCard icon={Users}>

              <Accordion
                type="single"
                collapsible
                className="w-full space-y-3"
              >

                {[
                  {
                    value: "item-1",
                    title: "Keynote Speakers",
                    content: conference.keynoteSpeakers,
                  },
                  {
                    value: "item-2",
                    title: "Organizing Committee",
                    content: conference.organizingCommittee,
                  },
                  {
                    value: "item-4",
                    title: "Editorial Board Members / Track Chairs",
                    content: conference.editorialBoard,
                  },
                ].map((item) => (

                  <AccordionItem
                    key={item.value}
                    value={item.value}
                    className="group/accordion
                    overflow-hidden rounded-lg
                    border border-[#D5E5E2]
                    bg-[#F8FBFA] px-4
                    transition-all duration-300
                    hover:border-[#0F766E]/40
                    hover:bg-[#F2F8F7]
                    data-[state=open]:border-[#BBDDD5]
                    data-[state=open]:bg-white"
                  >

                    <AccordionTrigger
                      className="gap-3 py-3.5
                      text-left text-sm font-semibold
                      leading-6 text-[#10343A]
                      transition-colors duration-300
                      hover:text-[#0F766E]
                      hover:no-underline
                      data-[state=open]:text-[#0F766E]
                      sm:text-base"
                    >

                      <span className="flex min-w-0
                        items-center gap-3">

                        <span className="flex h-10 w-10
                          shrink-0 items-center
                          justify-center rounded-lg
                          bg-[#E5F4EF] text-[#0F766E]
                          transition-colors duration-300
                          group-hover/accordion:bg-[#0F766E]
                          group-hover/accordion:text-white">

                          <Users size={19} />

                        </span>

                        <span className="break-words">

                          {item.title}

                        </span>

                      </span>

                    </AccordionTrigger>

                    <AccordionContent className="pb-4">

                      <div className="border-t
                        border-[#E5EEEC] pt-4">

                        <RenderCommittee
                          htmlContent={item.content}
                        />

                      </div>

                    </AccordionContent>

                  </AccordionItem>

                ))}

              </Accordion>

            </EyecatchyCard>


            {/* =====================================
                    SUBMISSION GUIDELINES
            ===================================== */}

            <EyecatchyCard
              icon={FileText}
              title="Submission Guidelines"
            >

              <div className="space-y-5">


                {/* CALL FOR PAPERS STATUS */}

                {isCallForPapersOpen ? (

                  <div className="flex items-start gap-3
                    rounded-lg border border-[#B8DDD1]
                    border-l-4 border-l-[#0F766E]
                    bg-[#E8F7F1] px-4 py-4">

                    <CheckCircle
                      className="mt-0.5 h-5 w-5
                      shrink-0 text-[#0F766E]"
                    />

                    <div className="min-w-0">

                      <h4 className="text-sm font-bold
                        text-[#10343A]">

                        Call for Papers is Open

                      </h4>

                      <p className="mt-1 text-sm
                        leading-6 text-[#52676B]">

                        Submission Deadline:{" "}

                        {format(
                          new Date(conference.submissionEndDate),
                          "PPP"
                        )}

                      </p>

                    </div>

                  </div>

                ) : (

                  <div className="rounded-lg border
                    border-[#E5E7EB] border-l-4
                    border-l-slate-400 bg-slate-50
                    px-4 py-3">

                    <p className="text-sm leading-6
                      text-[#52676B]">

                      The call for papers for this
                      conference has closed.

                    </p>

                  </div>

                )}


                {/* SUBMISSION DATES */}

                <div className="flex items-start gap-3
                  border-b border-[#E5EEEC] pb-4">

                  <Calendar
                    size={19}
                    className="mt-0.5 shrink-0
                    text-[#0F766E]"
                  />

                  <div>

                    <p className="text-sm font-semibold
                      text-[#10343A]">

                      Submission Dates:

                    </p>

                    <p className="mt-1 text-sm
                      leading-6 text-[#52676B]">

                      {format(
                        new Date(conference.submissionStartDate),
                        "PPP"
                      )}

                      {" "}to{" "}

                      {format(
                        new Date(conference.submissionEndDate),
                        "PPP"
                      )}

                    </p>

                  </div>

                </div>


                {/* ACCEPTED PAPER CATEGORIES */}

                <div>

                  <p className="text-sm font-semibold
                    text-[#10343A]">

                    Accepted Categories:

                  </p>

                  <div className="mt-3 flex flex-wrap
                    gap-2">

                    {conference.paperCategories.map((cat) => (

                      <Badge
                        key={cat}
                        variant="outline"
                        className="rounded-md
                        border-[#BBDDD5]
                        bg-[#E5F4EF] px-3 py-1.5
                        text-xs font-medium
                        text-[#0F766E]
                        transition-colors duration-300
                        hover:bg-[#D1F2E8]"
                      >

                        {getPaperCategoryLabel(cat)}

                      </Badge>

                    ))}

                  </div>

                </div>


                {/* PEER REVIEW METHOD */}

                {conference.peerReviewMethod && (

                  <div className="border-t
                    border-[#E5EEEC] pt-4">

                    <p className="text-sm leading-7
                      text-[#52676B]">

                      <strong className="font-semibold
                        text-[#10343A]">

                        Review Method:

                      </strong>

                      {" "}{conference.peerReviewMethod}

                    </p>

                  </div>

                )}


                {/* SUBMISSION INSTRUCTIONS */}

                {conference.submissionInstructions && (

                  <div className="border-t
                    border-[#E5EEEC] pt-4">

                    <h4 className="mb-3 text-sm
                      font-semibold text-[#10343A]">

                      Instructions:

                    </h4>

                    {renderRichContent(
                      conference.submissionInstructions
                    )}

                  </div>

                )}


                {/* DOWNLOAD PAPER TEMPLATE */}

                {conference.paperTemplateUrl && (

                  <Button
                    asChild
                    variant="link"
                    className="group/btn h-auto w-fit
                    max-w-full gap-2 whitespace-normal
                    rounded-lg border border-[#BBDDD5]
                    !bg-[#F2F8F7] px-4 py-3
                    text-sm font-semibold
                    !text-[#0F766E]
                    transition-all duration-300
                    hover:!bg-[#0F766E]
                    hover:!text-white
                    hover:no-underline"
                  >

                    <a
                      href={conference.paperTemplateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >

                      <Download
                        size={17}
                        className="shrink-0
                        transition-transform duration-300
                        motion-safe:group-hover/btn:translate-y-0.5"
                      />

                      Download Paper Template

                    </a>

                  </Button>

                )}

              </div>

            </EyecatchyCard>


            {/* =====================================
                    REGISTRATION AND FEES
            ===================================== */}

            {conference.registrationFees && (

              <EyecatchyCard
                icon={Banknote}
                title="Registration & Fees"
              >

                <RenderRegistrationTable
                  htmlContent={conference.registrationFees}
                />

              </EyecatchyCard>

            )}


            {/* =====================================
                        ACCOMMODATION
            ===================================== */}

            {conference.accommodationDetails && (

              <EyecatchyCard
                icon={Hotel}
                title="Accommodation"
              >

                {renderRichContent(
                  conference.accommodationDetails
                )}

              </EyecatchyCard>

            )}

          </main>


          {/* =====================================
                         SIDEBAR
          ===================================== */}

          <aside className="min-w-0 self-start
            space-y-5 lg:sticky lg:top-24
            lg:col-span-4">


            {/* EVENT DETAILS */}

            <Card className="overflow-hidden
              rounded-xl border border-[#D5E5E2]
              bg-white shadow-sm">


              {/* EVENT DETAILS HEADER */}

              <CardHeader className="space-y-0
                bg-[#10343A] px-5 py-4">

                <CardTitle className="flex items-center
                  gap-3 text-base font-semibold
                  !text-white sm:text-lg">

                  <Info
                    size={21}
                    className="shrink-0 text-[#86E3CD]"
                  />

                  Event Details

                </CardTitle>

              </CardHeader>


              <CardContent className="space-y-4 p-5">


                {/* CONFERENCE DATE */}

                <div className="group/detail flex
                  items-start gap-3">

                  <div className="flex h-11 w-11
                    shrink-0 items-center
                    justify-center rounded-lg
                    bg-[#E5F4EF] text-[#0F766E]
                    transition-colors duration-300
                    group-hover/detail:bg-[#0F766E]
                    group-hover/detail:text-white">

                    <Calendar size={21} />

                  </div>

                  <div className="min-w-0">

                    <p className="text-sm font-semibold
                      text-[#10343A]">

                      Date

                    </p>

                    <p className="mt-1 break-words
                      text-sm leading-6
                      text-[#52676B]">

                      {conference.date}

                    </p>

                  </div>

                </div>

                <Separator className="bg-[#E5EEEC]" />


                {/* CONFERENCE VENUE */}

                <div className="group/detail flex
                  items-start gap-3">

                  <div className="flex h-11 w-11
                    shrink-0 items-center
                    justify-center rounded-lg
                    bg-[#E5F4EF] text-[#0F766E]
                    transition-colors duration-300
                    group-hover/detail:bg-[#0F766E]
                    group-hover/detail:text-white">

                    <MapPin size={21} />

                  </div>

                  <div className="min-w-0">

                    <p className="text-sm font-semibold
                      text-[#10343A]">

                      Venue

                    </p>

                    <p className="mt-1 break-words
                      text-sm leading-6
                      text-[#52676B]">

                      {conference.venueName}

                      <br />

                      {conference.location}

                    </p>

                  </div>

                </div>


                {/* CONFERENCE KEYWORDS */}

                {conference.keywords && (

                  <>

                    <Separator className="bg-[#E5EEEC]" />

                    <div>

                      <p className="mb-3 text-sm
                        font-semibold text-[#10343A]">

                        Keywords

                      </p>

                      <div className="flex flex-wrap
                        gap-2">

                        {conference.keywords
                          .split(",")
                          .map((k, index) =>
                            k.trim() && (

                              <Badge
                                key={`${k.trim()}-${index}`}
                                variant="secondary"
                                className="max-w-full
                                whitespace-normal
                                break-words rounded-md
                                border border-[#D5E5E2]
                                bg-[#F2F8F7]
                                px-3 py-1.5
                                text-xs font-medium
                                text-[#0F766E]
                                transition-colors duration-300
                                hover:bg-[#D1F2E8]"
                              >

                                {k.trim()}

                              </Badge>

                            )
                          )}

                      </div>

                    </div>

                  </>

                )}

              </CardContent>

            </Card>


            {/* IMPORTANT DATES */}

            <ImportantDates />

          </aside>

        </div>

      </section>

    </div>

  );

}


// ==========================================
// CONFERENCE DETAIL PAGE
// ==========================================

export default function ConferenceDetailPage() {

  const { id: conferenceId } = useParams();

  return (

    <Suspense fallback={<LoadingSkeleton />}>

      <ConferenceDetailClient
        conferenceId={conferenceId}
      />

    </Suspense>

  );

}