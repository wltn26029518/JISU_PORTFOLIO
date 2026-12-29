"use strict";
/**
 * Starts the home page and the finished sites, then opens the home page.
 * Used by start.cmd. --no-open: do not open the browser.
 */
const { execSync, spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

// Add a site here when its row on the home page becomes a link.
const SITES = [
  { name: "home", url: "http://localhost:3003/", text: "포트폴리오" },
  { name: "britz", url: "http://localhost:3000/britz", text: "/britz/_next/" },
  { name: "puregarden", url: "http://localhost:3001/puregarden", text: "/puregarden/_next/" },
  { name: "greektok", url: "http://localhost:3002/greektok", text: "/greektok/_next/" },
];

/** "on": this site answers. "other": something else uses the port. "off": nothing does. */
async function state({ url, text }) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
    return res.ok && (await res.text()).includes(text) ? "on" : "other";
  } catch (error) {
    return error.cause?.code === "ECONNREFUSED" ? "off" : "other";
  }
}

async function start(site) {
  const now = await state(site);
  if (now === "on") return console.log(`[${site.name}] 이미 켜져 있습니다.`);
  if (now === "other")
    throw new Error(`다른 프로그램이 ${new URL(site.url).host} 주소를 쓰고 있습니다. 그 프로그램을 끄고 다시 실행해 주세요.`);

  const cwd = path.join(__dirname, "..", "sites", site.name);
  if (!fs.existsSync(path.join(cwd, "package.json")))
    throw new Error(`sites/${site.name} 폴더가 없습니다. Claude에게 "브랜치를 최신 test에 맞춰줘"라고 해 주세요.`);
  if (!fs.existsSync(path.join(cwd, "node_modules"))) {
    console.log(`[${site.name}] 처음 한 번만 필요한 파일을 받습니다. 1분쯤 걸립니다.`);
    execSync("npm ci --no-audit --no-fund", { cwd, stdio: "inherit" });
  }

  const port = new URL(site.url).port;
  const next = path.join(cwd, "node_modules", "next", "dist", "bin", "next");
  const child = spawn(process.execPath, [next, "dev", "--port", port], { cwd, stdio: "inherit" });
  const exited = new Promise((_, reject) =>
    child.on("exit", () => reject(new Error(`[${site.name}] 실행이 멈췄습니다.`))),
  );
  exited.catch(() => {});
  const ready = (async () => {
    const end = Date.now() + 90_000;
    while (Date.now() < end) {
      if ((await state(site)) === "on") return;
      await new Promise((r) => setTimeout(r, 500));
    }
    throw new Error(`[${site.name}] 90초 안에 켜지지 않았습니다.`);
  })();
  await Promise.race([ready, exited]);
}

(async () => {
  console.log("포트폴리오를 켜는 중입니다...\n");
  for (const site of SITES) await start(site);
  const { url } = SITES[0];
  if (!process.argv.includes("--no-open")) execSync(`start "" "${url}"`);
  console.log(`\n준비됐습니다: ${url}\n끄려면 이 창을 닫으세요.\n`);
})().catch((error) => {
  console.error(`\n켜지 못했습니다. ${error.message}`);
  process.exit(1);
});
