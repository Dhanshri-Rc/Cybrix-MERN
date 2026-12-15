// src/services/inquiryService.js
'use server';
import { db } from "../lib/mongo.js";
import { collection, query, where, getDocs, addDoc, orderBy, doc, updateDoc, deleteDoc } from "../lib/mongo.js";
import { z } from 'zod';
const inquirySchema = z.object({
    name: z.string().min(2, "Name is required."),
    email: z.string().email("Please enter a valid email address."),
    subject: z.string().optional(),
    message: z.string().optional(),
    type: z.string().default('General Inquiry'),
    details: z.string().optional(),
    phone: z.string().optional(),
    city: z.string().optional(),
    university: z.string().optional(),
    degree: z.string().optional(),
    resumeData: z.string().optional(),
    organization: z.string().optional(),
    jobTitle: z.string().optional(),
    industry: z.string().optional(),
    howHeard: z.string().optional(),
    questionsForSpeaker: z.string().optional(),
    futureWebinarsInterest: z.boolean().optional(),
    consent: z.boolean().optional(),
    privacyConsent: z.boolean().optional(),
});
export async function getPendingEnquiryCount() {
    try {
        const q = query(collection(db, "enquiries"), where("status", "==", "Pending"));
        const querySnapshot = await getDocs(q);
        return querySnapshot.size;
    }
    catch (error) {
        console.error("Error fetching pending enquiry count: ", error);
        return 0;
    }
}
export async function addInquiry(data) {
    try {
        const validationResult = inquirySchema.safeParse(data);
        if (!validationResult.success) {
            return { success: false, message: validationResult.error.errors[0].message };
        }
        const dataToSave = validationResult.data;
        if ((dataToSave.type === 'Internship Application' || dataToSave.type === 'Webinar Registration') && !dataToSave.subject) {
            dataToSave.subject = `${dataToSave.type}: ${dataToSave.details || 'N/A'}`;
        }
        if (!dataToSave.subject && dataToSave.type === 'General Inquiry') {
            return { success: false, message: "Subject is required for this type of inquiry." };
        }
        await addDoc(collection(db, 'inquiries'), {
            ...dataToSave,
            status: 'New',
            date: new Date(),
        });
        return { success: true, message: 'Inquiry submitted successfully.' };
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'An unexpected error occurred.';
        console.error("Error adding inquiry:", error);
        return { success: false, message: `Failed to submit inquiry: ${message}` };
    }
}
export async function getInquiries() {
    try {
        const q = query(collection(db, 'inquiries'), orderBy('date', 'desc'));
        const querySnapshot = await getDocs(q);
        const inquiries = [];
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            inquiries.push({
                id: doc.id,
                name: data.name,
                email: data.email,
                subject: data.subject,
                message: data.message,
                status: data.status,
                type: data.type || 'General Inquiry',
                details: data.details,
                date: data.date.toDate().toISOString(),
                phone: data.phone,
                city: data.city,
                university: data.university,
                degree: data.degree,
                resumeData: data.resumeData,
                organization: data.organization,
                jobTitle: data.jobTitle,
                industry: data.industry,
                howHeard: data.howHeard,
                questionsForSpeaker: data.questionsForSpeaker,
                futureWebinarsInterest: data.futureWebinarsInterest,
                consent: data.consent,
                privacyConsent: data.privacyConsent,
            });
        });
        return inquiries;
    }
    catch (error) {
        console.error("Error fetching inquiries: ", error);
        return [];
    }
}
export async function updateInquiryStatus(id, status) {
    try {
        if (!id) {
            return { success: false, message: 'Inquiry ID is required.' };
        }
        const inquiryRef = doc(db, 'inquiries', id);
        await updateDoc(inquiryRef, { status });
        return { success: true, message: 'Inquiry status updated successfully.' };
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'An unexpected error occurred.';
        return { success: false, message: `Failed to update status: ${message}` };
    }
}
export async function deleteInquiry(id) {
    try {
        if (!id) {
            return { success: false, message: 'Inquiry ID is required.' };
        }
        await deleteDoc(doc(db, 'inquiries', id));
        return { success: true, message: 'Inquiry deleted successfully.' };
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'An unexpected error occurred.';
        return { success: false, message: `Failed to delete inquiry: ${message}` };
    }
}
