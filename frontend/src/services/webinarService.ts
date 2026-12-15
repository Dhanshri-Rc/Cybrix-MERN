import {rpc} from "@/lib/rpc";
export type { Webinar } from "../../../backend/src/services/webinarService";
export const addWebinar: typeof import("../../../backend/src/services/webinarService").addWebinar = (...args: any[]) => rpc("webinarService.addWebinar",args) as any;
export const getWebinars: typeof import("../../../backend/src/services/webinarService").getWebinars = (...args: any[]) => rpc("webinarService.getWebinars",args) as any;
export const updateWebinar: typeof import("../../../backend/src/services/webinarService").updateWebinar = (...args: any[]) => rpc("webinarService.updateWebinar",args) as any;
export const deleteWebinar: typeof import("../../../backend/src/services/webinarService").deleteWebinar = (...args: any[]) => rpc("webinarService.deleteWebinar",args) as any;
