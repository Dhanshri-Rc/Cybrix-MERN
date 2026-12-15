import {rpc} from "@/lib/rpc";
export const sendEmail: typeof import("../../../backend/src/services/emailService").sendEmail = (...args: any[]) => rpc("emailService.sendEmail",args) as any;
