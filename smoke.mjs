import { chromium, firefox } from "playwright";
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const shots = path.join(root, "docs", "screenshots");
const url = "http://127.0.0.1:4173";
const vite = path.join(root, "node_modules", "vite", "bin", "vite.js");
const server = spawn(process.execPath, [vite, "preview", "--host", "127.0.0.1", "--port", "4173", "--strictPort"], {
  cwd: root, stdio: ["ignore", "pipe", "pipe"]
});
let logs = "";
server.stdout.on("data", b => { logs += b; });
server.stderr.on("data", b => { logs += b; });
const results = [];
try {
  for (let i = 0; i < 80; i++) {
    if (server.exitCode !== null) throw Error("Preview stopped: " + logs);
    try { if ((await fetch(url)).ok) break; } catch {}
    if (i === 79) throw Error("Preview did not start: " + logs);
    await new Promise(resolve => setTimeout(resolve, 150));
  }
  await mkdir(shots, { recursive: true });
  for (const [name, engine, options] of [
    ["Chromium", chromium, process.env.PORTFOLIO_CHROMIUM_PATH
      ? { executablePath: process.env.PORTFOLIO_CHROMIUM_PATH } : {}],
    ["Firefox", firefox, {}]
  ]) {
    const browser = await engine.launch({ headless: true, ...options });
    try {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      const errors = [];
      page.on("pageerror", e => errors.push(e.message));
      await page.goto(url, { waitUntil: "networkidle" });
      assert.equal(await page.title(), "Nagesh Kankatte — Frontend Developer");
      await page.getByRole("button", { name: "View Atlas Analytics case study" }).click();
      await page.getByRole("dialog").waitFor();
      assert.equal(await page.getByRole("dialog").getByText("Challenge").isVisible(), true);
      await page.keyboard.press("Escape");
      await page.getByRole("dialog").waitFor({ state: "hidden" });
      const resume = await page.request.get(url + "/resume.pdf");
      assert.equal(resume.ok(), true);
      assert.equal((await resume.body()).subarray(0, 4).toString(), "%PDF");
      for (const width of [1440, 768, 390]) {
        await page.setViewportSize({ width, height: 900 });
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true,
          name + " horizontal overflow at " + width);
      }
      await page.getByRole("button", { name: "Menu" }).click();
      await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Skills" }).click();
      assert.equal(await page.getByRole("button", { name: "Menu" }).isVisible(), true);
      assert.deepEqual(errors, []);
      if (name === "Chromium") {
        await page.goto(url, { waitUntil: "networkidle" });
        await page.screenshot({ path: path.join(shots, "mobile.png"), fullPage: true });
        await page.setViewportSize({ width: 1440, height: 900 });
        await page.goto(url, { waitUntil: "networkidle" });
        for (const image of await page.locator(".project-art img").all()) {
          await image.scrollIntoViewIfNeeded();
          await image.evaluate(img => img.decode());
        }
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await page.screenshot({ path: path.join(shots, "desktop.png"), fullPage: true });
        await page.screenshot({ path: path.join(shots, "preview.png") });
      }
      results.push(name + ": navigation, dialog, resume and responsive widths passed");
      await page.close();
    } finally { await browser.close(); }
  }
  await writeFile(path.join(root, "docs", "verification.txt"), results.join("\n") + "\n");
  console.log(results.join("\n"));
} finally {
  server.kill();
}
