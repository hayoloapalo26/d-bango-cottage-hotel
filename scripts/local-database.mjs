import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const workspace = resolve(import.meta.dirname, "..");
const root = resolve(workspace, ".dbango", "postgres");
const executable = resolve(root, "node_modules/@embedded-postgres/windows-x64/native/bin/postgres.exe");
const data = resolve(root, "data");

if (!existsSync(executable) || !existsSync(resolve(data, "PG_VERSION"))) {
  console.error("Cluster PostgreSQL lokal belum terpasang di .dbango/postgres.");
  process.exit(1);
}

const postgres = spawn(executable, ["-D", data, "-h", "127.0.0.1", "-p", "55432", "-c", "timezone=Asia/Jakarta"], {
  stdio: "inherit",
  windowsHide: true,
});
postgres.once("error", (error) => {
  console.error(error.message);
  process.exitCode = 1;
});
postgres.once("exit", (code) => { process.exitCode = code ?? 1; });
