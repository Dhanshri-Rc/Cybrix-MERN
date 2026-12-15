import "dotenv/config";
import mongoose from "mongoose";
import { getSuperAdmin } from "./services/superAdminService";
if (
  !process.env.MONGO_URI ||
  !process.env.ADMIN_EMAIL ||
  !process.env.ADMIN_PASSWORD ||
  process.env.ADMIN_PASSWORD.length < 12 ||
  process.env.ADMIN_PASSWORD.startsWith("replace-")
)
  throw new Error(
    "Set MONGO_URI, ADMIN_EMAIL and a private password of at least 12 characters.",
  );
await mongoose.connect(process.env.MONGO_URI);
const result = await getSuperAdmin();
console.log(
  result.success
    ? "Super admin ready. Existing account retained."
    : result.message,
);
await mongoose.disconnect();
if (!result.success) process.exitCode = 1;
