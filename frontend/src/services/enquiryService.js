import { rpc } from "@/lib/rpc";
export const createEnquiry = (...args) => rpc("enquiryService.createEnquiry", args);
export const getEnquiries = (...args) => rpc("enquiryService.getEnquiries", args);
export const getPendingEnquiryCount = (...args) => rpc("enquiryService.getPendingEnquiryCount", args);
export const processEnquiry = (...args) => rpc("enquiryService.processEnquiry", args);
