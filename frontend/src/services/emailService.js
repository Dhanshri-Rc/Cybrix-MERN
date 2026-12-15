import { rpc } from "@/lib/rpc";
export const sendEmail = (...args) => rpc("emailService.sendEmail", args);
