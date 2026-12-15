import {rpc} from "@/lib/rpc";
export type { Enquiry } from "../../../backend/src/services/enquiryService";
export const createEnquiry: typeof import("../../../backend/src/services/enquiryService").createEnquiry = (...args: any[]) => rpc("enquiryService.createEnquiry",args) as any;
export const getEnquiries: typeof import("../../../backend/src/services/enquiryService").getEnquiries = (...args: any[]) => rpc("enquiryService.getEnquiries",args) as any;
export const getPendingEnquiryCount: typeof import("../../../backend/src/services/enquiryService").getPendingEnquiryCount = (...args: any[]) => rpc("enquiryService.getPendingEnquiryCount",args) as any;
export const processEnquiry: typeof import("../../../backend/src/services/enquiryService").processEnquiry = (...args: any[]) => rpc("enquiryService.processEnquiry",args) as any;
