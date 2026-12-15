import { rpc } from "@/lib/rpc";
export const addSubAdmin = (...args) => rpc("subAdminService.addSubAdmin", args);
export const getSubAdmins = (...args) => rpc("subAdminService.getSubAdmins", args);
export const getSubAdminByEmail = (...args) => rpc("subAdminService.getSubAdminByEmail", args);
export const getSubAdminById = (...args) => rpc("subAdminService.getSubAdminById", args);
export const verifySubAdminCredentials = (...args) => rpc("subAdminService.verifySubAdminCredentials", args);
export const updateSubAdminStatus = (...args) => rpc("subAdminService.updateSubAdminStatus", args);
export const updateSubAdmin = (...args) => rpc("subAdminService.updateSubAdmin", args);
export const deleteSubAdmin = (...args) => rpc("subAdminService.deleteSubAdmin", args);
