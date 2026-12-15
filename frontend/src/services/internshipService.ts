import {rpc} from "@/lib/rpc";
export type { Internship } from "../../../backend/src/services/internshipService";
export const addInternship: typeof import("../../../backend/src/services/internshipService").addInternship = (...args: any[]) => rpc("internshipService.addInternship",args) as any;
export const getInternships: typeof import("../../../backend/src/services/internshipService").getInternships = (...args: any[]) => rpc("internshipService.getInternships",args) as any;
export const updateInternship: typeof import("../../../backend/src/services/internshipService").updateInternship = (...args: any[]) => rpc("internshipService.updateInternship",args) as any;
export const deleteInternship: typeof import("../../../backend/src/services/internshipService").deleteInternship = (...args: any[]) => rpc("internshipService.deleteInternship",args) as any;
