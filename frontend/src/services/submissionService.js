import { rpc } from "@/lib/rpc";
export const addSubmission = (...args) => rpc("submissionService.addSubmission", args);
export const getSubmissions = (...args) => rpc("submissionService.getSubmissions", args);
export const updateSubmission = (...args) => rpc("submissionService.updateSubmission", args);
export const deleteSubmission = (...args) => rpc("submissionService.deleteSubmission", args);
