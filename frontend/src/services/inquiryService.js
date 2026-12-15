import { rpc } from "@/lib/rpc";
export const getPendingEnquiryCount = (...args) => rpc("inquiryService.getPendingEnquiryCount", args);
export const addInquiry = (...args) => rpc("inquiryService.addInquiry", args);
export const getInquiries = (...args) => rpc("inquiryService.getInquiries", args);
export const updateInquiryStatus = (...args) => rpc("inquiryService.updateInquiryStatus", args);
export const deleteInquiry = (...args) => rpc("inquiryService.deleteInquiry", args);
