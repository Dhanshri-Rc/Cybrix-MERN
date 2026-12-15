import { rpc } from "@/lib/rpc";
export const addInternship = (...args) => rpc("internshipService.addInternship", args);
export const getInternships = (...args) => rpc("internshipService.getInternships", args);
export const updateInternship = (...args) => rpc("internshipService.updateInternship", args);
export const deleteInternship = (...args) => rpc("internshipService.deleteInternship", args);
