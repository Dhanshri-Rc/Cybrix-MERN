import { rpc } from "@/lib/rpc";
export const getPages = (...args) => rpc("cmsService.getPages", args);
export const getPageContent = (...args) => rpc("cmsService.getPageContent", args);
export const updatePageContent = (...args) => rpc("cmsService.updatePageContent", args);
