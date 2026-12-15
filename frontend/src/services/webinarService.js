import { rpc } from "@/lib/rpc";
export const addWebinar = (...args) => rpc("webinarService.addWebinar", args);
export const getWebinars = (...args) => rpc("webinarService.getWebinars", args);
export const updateWebinar = (...args) => rpc("webinarService.updateWebinar", args);
export const deleteWebinar = (...args) => rpc("webinarService.deleteWebinar", args);
