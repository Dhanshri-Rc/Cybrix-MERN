import {rpc} from "@/lib/rpc";
export type { Enquiry } from "../../../backend/src/services/inquiryService";
export type { Inquiry } from "../../../backend/src/services/inquiryService";
export const getPendingEnquiryCount: typeof import("../../../backend/src/services/inquiryService").getPendingEnquiryCount = (...args: any[]) => rpc("inquiryService.getPendingEnquiryCount",args) as any;
export const addInquiry: typeof import("../../../backend/src/services/inquiryService").addInquiry = (...args: any[]) => rpc("inquiryService.addInquiry",args) as any;
export const getInquiries: typeof import("../../../backend/src/services/inquiryService").getInquiries = (...args: any[]) => rpc("inquiryService.getInquiries",args) as any;
export const updateInquiryStatus: typeof import("../../../backend/src/services/inquiryService").updateInquiryStatus = (...args: any[]) => rpc("inquiryService.updateInquiryStatus",args) as any;
export const deleteInquiry: typeof import("../../../backend/src/services/inquiryService").deleteInquiry = (...args: any[]) => rpc("inquiryService.deleteInquiry",args) as any;
