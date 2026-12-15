import { rpc } from "@/lib/rpc";
export const updatePaymentUrl = (...args) => rpc("settingsService.updatePaymentUrl", args);
export const getPaymentUrl = (...args) => rpc("settingsService.getPaymentUrl", args);
