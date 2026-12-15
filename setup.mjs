import { randomBytes } from "node:crypto";
import { existsSync, writeFileSync, readFileSync } from "node:fs";
const file = "backend/.env";
if (!existsSync(file)) {
  const config = readFileSync("backend/.env.example", "utf8")
    .replace(/^MONGO_URI=.*$/m, "MONGO_URI=mongodb://127.0.0.1:27017/cybrix")
    .replace(/^ADMIN_EMAIL=.*$/m, "ADMIN_EMAIL=superadmin@cybrix.com")
    .replace(
      /^ADMIN_PASSWORD=.*$/m,
      "ADMIN_PASSWORD=" + randomBytes(18).toString("hex"),
    )
    .replace(
      /^JWT_SECRET=.*$/m,
      "JWT_SECRET=" + randomBytes(48).toString("hex"),
    );
  writeFileSync(file, config, { flag: "wx", mode: 0o600 });
  console.log(
    "Created backend/.env with unique local credentials. Keep this file private.",
  );
} else console.log("Existing backend/.env preserved.");
