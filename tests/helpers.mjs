// Testy běží proti produkčnímu buildu (nejdřív `npm run build`), ve skutečném Chromiu.
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

export const root = fileURLToPath(new URL("..", import.meta.url));

const freePort = () =>
  new Promise((resolve, reject) => {
    const s = createServer();
    s.once("error", reject);
    s.listen(0, () => {
      const { port } = s.address();
      s.close(() => resolve(port));
    });
  });

export async function startSite() {
  if (!existsSync(`${root}/.next/BUILD_ID`)) throw new Error("Chybí build, spusťte nejdřív: npm run build");
  const port = await freePort();
  const url = `http://localhost:${port}`;
  const proc = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], {
    cwd: root,
    stdio: "ignore",
  });
  for (let i = 0; ; i++) {
    try {
      await fetch(url);
      break;
    } catch (e) {
      if (i > 100 || proc.exitCode !== null) {
        proc.kill();
        throw e;
      }
      await new Promise((r) => setTimeout(r, 100));
    }
  }
  return { url, stop: () => proc.kill() };
}

/** CHROMIUM_PATH = vlastní prohlížeč; jinak ten z `npx playwright-core install chromium`. */
export const launch = () => chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
