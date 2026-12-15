// src/lib/types.js
import { z } from 'zod';
export const faqSchema = z.object({
    question: z.string().min(1, "Question cannot be empty."),
    answer: z.string().min(1, "Answer cannot be empty."),
});
// Zod schema for the new detailed conference form
export const conferenceSchema = z.object({
    // --- Basic Details ---
    title: z.string().min(10, "Title must be at least 10 characters long."),
    shortTitle: z.string().min(3, "Short title/acronym is required."),
    tagline: z.string().optional(),
    // --- Schedule & Location ---
    startDate: z.coerce.date({ required_error: "Start date is required." }),
    endDate: z.coerce.date({ required_error: "End date is required." }),
    venueName: z.string().min(3, "Venue name is required."),
    country: z.string().min(2, "Country is required."),
    modeOfConference: z.array(z.string()).refine((value) => value.some((item) => item), {
        message: "You have to select at least one conference mode.",
    }),
    // --- About & Contact ---
    aboutConference: z.string().min(50, "About section must be at least 50 characters."),
    conferenceWebsite: z.string().url("Please enter a valid URL.").optional().or(z.literal('')),
    conferenceLogo: z.any().optional(), // File uploads are optional during step validation
    conferenceEmail: z.string().email("Please enter a valid contact email."),
    // --- People & Organization ---
    organizingCommittee: z.string().optional(),
    keynoteSpeakers: z.string().optional(),
    editorialBoard: z.string().optional(),
    teamBios: z.string().optional(),
    // --- Submissions & Content ---
    tracks: z.string().optional(),
    keywords: z.string().optional(),
    submissionInstructions: z.string().optional(),
    paperTemplate: z.any().optional(), // File uploads are optional during step validation
    submissionStartDate: z.coerce.date({ required_error: "Submission start date is required." }),
    submissionEndDate: z.coerce.date({ required_error: "Abstract submission deadline is required." }),
    fullPaperSubmissionDeadline: z.coerce.date().optional(),
    registrationDeadline: z.coerce.date().optional(),
    paperCategories: z.array(z.string()).refine((value) => value.some((item) => item), {
        message: "You have to select at least one paper category.",
    }),
    peerReviewMethod: z.string().optional(),
    // --- Additional Information ---
    registrationFees: z.string().optional(),
    accommodationDetails: z.string().optional(),
    faqs: z.array(faqSchema).optional(),
    // --- Admin ---
    editorChoice: z.string().optional()
});
