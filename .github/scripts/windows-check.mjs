// usage: node windows-check.mjs <open|update> <expected version> [version to update to]
// Opens the installed app on a throwaway runner and reads it over the DevTools port.
// "update" also runs the app's own updater: check, download and install.
import { spawn, spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const [mode, version, next] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const dir = join(process.env.LOCALAPPDATA, "Programs", "pacara-studio");
const exeName = readdirSync(dir).find((f) => /^Pacar.*\.exe$/.test(f));
const port = 9377;

async function until(label, ms, read) {
  const end = Date.now() + ms;
  let last;
  while (Date.now() < end) {
    try {
      const value = await read();
      if (value) return value;
    } catch (error) {
      last = error;
    }
    await sleep(1500);
  }
  throw new Error(`timed out: ${label} ${last ?? ""}`);
}

async function evaluate(expression, timeout = 60_000) {
  const pages = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const page = pages.find((p) => p.type === "page" && p.url.startsWith("t3code://app"));
  if (!page) throw new Error("no app page yet");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((ok, no) => ((ws.onopen = ok), (ws.onerror = no)));
  try {
    return await new Promise((ok, no) => {
      setTimeout(() => no(new Error("evaluate timed out")), timeout);
      ws.onmessage = (m) => {
        const r = JSON.parse(m.data);
        if (r.id !== 1) return;
        r.result?.exceptionDetails ? no(new Error(JSON.stringify(r.result.exceptionDetails))) : ok(r.result.result.value);
      };
      ws.send(JSON.stringify({ id: 1, method: "Runtime.evaluate", params: { expression, awaitPromise: true, returnByValue: true } }));
    });
  } finally {
    ws.close();
  }
}

const state = () => evaluate("window.desktopBridge.getUpdateState()");
const fileVersion = () =>
  spawnSync("powershell", ["-NoProfile", "-c", `(Get-Item -LiteralPath '${join(dir, exeName)}').VersionInfo.ProductVersion`]).stdout.toString().trim();

console.log("installed:", exeName, fileVersion());
const app = spawn(join(dir, exeName), [`--remote-debugging-port=${port}`], { detached: true, stdio: "ignore" });
app.unref();
await until("the window", 120_000, () => evaluate("document.body.innerText.trim().length > 20"));
await sleep(15_000);
const s = await until("the update state", 30_000, state);
console.log("running version:", s.currentVersion, "| updater:", s.enabled, s.status, s.message ?? "");
console.log("screen text:", (await evaluate("document.body.innerText")).replace(/\s+/g, " ").slice(0, 300));
if (!s.currentVersion.startsWith(version)) throw new Error(`expected ${version}`);

if (mode === "update") {
  // The app needs the previous installer in its cache to download only the changed parts.
  const found = await until("the new version", 120_000, async () => {
    await evaluate("window.desktopBridge.checkForUpdate()");
    const now = await state();
    console.log("check:", now.status, now.availableVersion, now.message ?? "");
    return ["available", "downloaded"].includes(now.status) && now;
  });
  if (found.availableVersion !== next) throw new Error(`offered ${found.availableVersion}, expected ${next}`);
  evaluate("window.desktopBridge.downloadUpdate()", 600_000).catch((e) => console.log("download call:", String(e)));
  await until("the download", 600_000, async () => {
    const now = await state();
    if (now.errorContext) throw new Error(now.message);
    return now.status === "downloaded";
  });
  console.log("downloaded", next);
  evaluate(`window.desktopBridge.installUpdate(${JSON.stringify(next)})`, 60_000).catch(() => {});
  await until("the installed update", 300_000, () => fileVersion().startsWith(next));
  console.log("installed after update:", fileVersion());
  await sleep(20_000);
  const logs = join(homedir(), ".pacara", "userdata", "logs");
  if (existsSync(logs))
    for (const f of readdirSync(logs, { recursive: true }).map(String).filter((x) => /desktop/i.test(x) && /\.log$/.test(x)))
      for (const line of readFileSync(join(logs, f), "utf8").split("\n"))
        if (/differential|block ?map|To download|full download/i.test(line)) console.log(line.slice(0, 400));
}
spawnSync("taskkill", ["/F", "/T", "/IM", exeName]);
writeFileSync("ok.txt", "ok");
