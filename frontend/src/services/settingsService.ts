import {rpc} from "@/lib/rpc";
export const updatePaymentUrl: typeof import("../../../backend/src/services/settingsService").updatePaymentUrl = (...args: any[]) => rpc("settingsService.updatePaymentUrl",args) as any;
export const getPaymentUrl: typeof import("../../../backend/src/services/settingsService").getPaymentUrl = (...args: any[]) => rpc("settingsService.getPaymentUrl",args) as any;
