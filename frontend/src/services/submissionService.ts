import {rpc} from "@/lib/rpc";
export const addSubmission: typeof import("../../../backend/src/services/submissionService").addSubmission = (...args: any[]) => rpc("submissionService.addSubmission",args) as any;
export const getSubmissions: typeof import("../../../backend/src/services/submissionService").getSubmissions = (...args: any[]) => rpc("submissionService.getSubmissions",args) as any;
export const updateSubmission: typeof import("../../../backend/src/services/submissionService").updateSubmission = (...args: any[]) => rpc("submissionService.updateSubmission",args) as any;
export const deleteSubmission: typeof import("../../../backend/src/services/submissionService").deleteSubmission = (...args: any[]) => rpc("submissionService.deleteSubmission",args) as any;

export type { Submission } from "@/lib/types";
