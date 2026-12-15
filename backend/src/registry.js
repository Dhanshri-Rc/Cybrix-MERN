import * as s0 from "./services/cmsService.js";
import * as s1 from "./services/conferenceService.js";
import * as s2 from "./services/emailService.js";
import * as s3 from "./services/enquiryService.js";
import * as s4 from "./services/inquiryService.js";
import * as s5 from "./services/internshipService.js";
import * as s6 from "./services/journalService.js";
import * as s7 from "./services/settingsService.js";
import * as s8 from "./services/subAdminService.js";
import * as s9 from "./services/submissionService.js";
import * as s10 from "./services/superAdminService.js";
import * as s11 from "./services/webinarService.js";
export const registry = {
    "cmsService.getPages": s0.getPages,
    "cmsService.getPageContent": s0.getPageContent,
    "cmsService.updatePageContent": s0.updatePageContent,
    "conferenceService.addConference": s1.addConference,
    "conferenceService.getConferences": s1.getConferences,
    "conferenceService.getConferenceById": s1.getConferenceById,
    "conferenceService.updateConference": s1.updateConference,
    "conferenceService.deleteConference": s1.deleteConference,
    "emailService.sendEmail": s2.sendEmail,
    "enquiryService.createEnquiry": s3.createEnquiry,
    "enquiryService.getEnquiries": s3.getEnquiries,
    "enquiryService.getPendingEnquiryCount": s3.getPendingEnquiryCount,
    "enquiryService.processEnquiry": s3.processEnquiry,
    "inquiryService.getPendingEnquiryCount": s4.getPendingEnquiryCount,
    "inquiryService.addInquiry": s4.addInquiry,
    "inquiryService.getInquiries": s4.getInquiries,
    "inquiryService.updateInquiryStatus": s4.updateInquiryStatus,
    "inquiryService.deleteInquiry": s4.deleteInquiry,
    "internshipService.addInternship": s5.addInternship,
    "internshipService.getInternships": s5.getInternships,
    "internshipService.updateInternship": s5.updateInternship,
    "internshipService.deleteInternship": s5.deleteInternship,
    "journalService.addJournal": s6.addJournal,
    "journalService.getJournals": s6.getJournals,
    "journalService.updateJournal": s6.updateJournal,
    "journalService.deleteJournal": s6.deleteJournal,
    "journalService.updateJournalStatus": s6.updateJournalStatus,
    "settingsService.updatePaymentUrl": s7.updatePaymentUrl,
    "settingsService.getPaymentUrl": s7.getPaymentUrl,
    "subAdminService.addSubAdmin": s8.addSubAdmin,
    "subAdminService.getSubAdmins": s8.getSubAdmins,
    "subAdminService.getSubAdminByEmail": s8.getSubAdminByEmail,
    "subAdminService.getSubAdminById": s8.getSubAdminById,
    "subAdminService.verifySubAdminCredentials": s8.verifySubAdminCredentials,
    "subAdminService.updateSubAdminStatus": s8.updateSubAdminStatus,
    "subAdminService.updateSubAdmin": s8.updateSubAdmin,
    "subAdminService.deleteSubAdmin": s8.deleteSubAdmin,
    "submissionService.addSubmission": s9.addSubmission,
    "submissionService.getSubmissions": s9.getSubmissions,
    "submissionService.updateSubmission": s9.updateSubmission,
    "submissionService.deleteSubmission": s9.deleteSubmission,
    "superAdminService.getSuperAdmin": s10.getSuperAdmin,
    "superAdminService.verifySuperAdminCredentials": s10.verifySuperAdminCredentials,
    "superAdminService.updateSuperAdmin": s10.updateSuperAdmin,
    "webinarService.addWebinar": s11.addWebinar,
    "webinarService.getWebinars": s11.getWebinars,
    "webinarService.updateWebinar": s11.updateWebinar,
    "webinarService.deleteWebinar": s11.deleteWebinar,
};
