import 'dotenv/config';
import mongoose from 'mongoose';
import { getSuperAdmin, updateSuperAdmin, verifySuperAdminCredentials } from './services/superAdminService.js';
const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!MONGO_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 12 || ADMIN_PASSWORD.startsWith('replace-')) {
  throw new Error('Configure backend/.env before resetting the admin.');
}
await mongoose.connect(MONGO_URI);
try {
  const result = await getSuperAdmin();
  if (!result.success || !result.admin) throw new Error(result.message);
  const updated = await updateSuperAdmin(result.admin.id, { email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
  if (!updated.success) throw new Error(updated.message);
  const verified = await verifySuperAdminCredentials(ADMIN_EMAIL, ADMIN_PASSWORD);
  if (!verified.success) throw new Error(verified.message);
  console.log('Super admin login verified in database:', mongoose.connection.name);
} finally {
  await mongoose.disconnect();
}
