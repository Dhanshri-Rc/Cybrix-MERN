import {rpc} from "@/lib/rpc";
export type { CmsPage } from "../../../backend/src/services/cmsService";
export const getPages: typeof import("../../../backend/src/services/cmsService").getPages = (...args: any[]) => rpc("cmsService.getPages",args) as any;
export const getPageContent: typeof import("../../../backend/src/services/cmsService").getPageContent = (...args: any[]) => rpc("cmsService.getPageContent",args) as any;
export const updatePageContent: typeof import("../../../backend/src/services/cmsService").updatePageContent = (...args: any[]) => rpc("cmsService.updatePageContent",args) as any;
