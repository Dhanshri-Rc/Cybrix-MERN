import { rpc } from "@/lib/rpc";
export const getSuperAdmin = (...args) => rpc("superAdminService.getSuperAdmin", args);
export const verifySuperAdminCredentials = (...args) => rpc("superAdminService.verifySuperAdminCredentials", args);
export const updateSuperAdmin = (...args) => rpc("superAdminService.updateSuperAdmin", args);
