import {rpc} from "@/lib/rpc";
export const addConference: typeof import("../../../backend/src/services/conferenceService").addConference = (...args: any[]) => rpc("conferenceService.addConference",args) as any;
export const getConferences: typeof import("../../../backend/src/services/conferenceService").getConferences = (...args: any[]) => rpc("conferenceService.getConferences",args) as any;
export const getConferenceById: typeof import("../../../backend/src/services/conferenceService").getConferenceById = (...args: any[]) => rpc("conferenceService.getConferenceById",args) as any;
export const updateConference: typeof import("../../../backend/src/services/conferenceService").updateConference = (...args: any[]) => rpc("conferenceService.updateConference",args) as any;
export const deleteConference: typeof import("../../../backend/src/services/conferenceService").deleteConference = (...args: any[]) => rpc("conferenceService.deleteConference",args) as any;

export type { Conference } from "@/lib/types";
