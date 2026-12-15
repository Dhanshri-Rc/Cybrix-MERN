import { rpc } from "@/lib/rpc";
export const addConference = (...args) => rpc("conferenceService.addConference", args);
export const getConferences = (...args) => rpc("conferenceService.getConferences", args);
export const getConferenceById = (...args) => rpc("conferenceService.getConferenceById", args);
export const updateConference = (...args) => rpc("conferenceService.updateConference", args);
export const deleteConference = (...args) => rpc("conferenceService.deleteConference", args);
