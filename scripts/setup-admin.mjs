import { randomBytes, pbkdf2Sync } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
require("@next/env").loadEnvConfig(process.cwd());
const email = process.argv[2]?.trim().toLowerCase();
if (!email || !/^[\w.+-]+@[\w.-]+\.[a-z]+$/i.test(email)) {
  console.error("Gunakan npm run admin:setup -- email-admin@example.com");
  process.exit(1);
}
const password = randomBytes(24).toString("base64url");
const salt = randomBytes(16);
const hash = pbkdf2Sync(password, salt, 600000, 32, "sha256");
const updates = {
  DBANGO_ADMIN_EMAIL: email,
  DBANGO_ADMIN_PASSWORD_HASH: salt.toString("hex") + ":" + hash.toString("hex"),
};
if (!process.env.AUTH_SECRET) updates.AUTH_SECRET = randomBytes(32).toString("hex");
if (!process.env.AUTH_URL && !process.env.POSTGRES_PRISMA_URL) updates.AUTH_URL = "http://localhost:3000";
if (!process.env.POSTGRES_PRISMA_URL) updates.DBANGO_CMS_LOCAL = "1";

let previous = "";
try {
  previous = readFileSync(".env.local", "utf8");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
const lines = previous.split(/\r?\n/).filter((line) => !Object.keys(updates).some((name) => line.startsWith(name + "=")));
writeFileSync(".env.local", lines.join("\n").trimEnd() + "\n" + Object.entries(updates).map(([name, value]) => name + "=" + JSON.stringify(value)).join("\n") + "\n", { mode: 0o600 });
console.log("Email admin: " + email + "\nKata sandi baru: " + password + "\nSimpan kata sandi di pengelola kata sandi, lalu mulai ulang server dan buka /admin/login.");
