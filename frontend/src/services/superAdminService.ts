import {rpc} from "@/lib/rpc";
export type { SuperAdmin } from "../../../backend/src/services/superAdminService";
export const getSuperAdmin: typeof import("../../../backend/src/services/superAdminService").getSuperAdmin = (...args: any[]) => rpc("superAdminService.getSuperAdmin",args) as any;
export const verifySuperAdminCredentials: typeof import("../../../backend/src/services/superAdminService").verifySuperAdminCredentials = (...args: any[]) => rpc("superAdminService.verifySuperAdminCredentials",args) as any;
export const updateSuperAdmin: typeof import("../../../backend/src/services/superAdminService").updateSuperAdmin = (...args: any[]) => rpc("superAdminService.updateSuperAdmin",args) as any;
