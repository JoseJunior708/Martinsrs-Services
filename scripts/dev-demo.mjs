import { spawn } from "node:child_process";
import path from "node:path";

const nextCli = path.resolve("node_modules", "next", "dist", "bin", "next");
const processo = spawn(process.execPath, [nextCli, "dev"], {
  stdio: "inherit",
  env: { ...process.env, DEMO_MODE: "true" },
});
processo.on("exit", (codigo) => { process.exitCode = codigo ?? 0; });
