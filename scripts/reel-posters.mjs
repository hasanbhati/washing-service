// Writes public/media/reels/reel-<id>.jpg from a frame of each reel (REEL_AT=0..1, REEL_IDS=a,b to limit).
// Chosen frames: 2377…=0.65, 1724…=0.3, 2061…=0.92 (then cropped to remove letterbox), 859…=0.15 (cropped to the inner photo). Needs `npm run dev` running.
// Usage: node scripts/reel-posters.mjs [baseUrl]
import { chromium } from "@playwright/test";
import { readdir, writeFile } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3000";
const dir = new URL("../public/media/reels/", import.meta.url);
const only = process.env.REEL_IDS?.split(",");
const frac = Number(process.env.REEL_AT ?? 0.45);
const ids = [...new Set((await readdir(dir)).filter((f) => f.endsWith(".mp4")).map((f) => f.split(".")[0].replace("reel-", "")))].filter((id) => !only || only.includes(id));

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(base);
for (const id of ids) {
  const files = await readdir(dir);
  const candidates = [`reel-${id}.av1.mp4`, `reel-${id}.mp4`].filter((f) => files.includes(f));
  let data = null;
  for (const file of candidates) {
    data = await page.evaluate(async ({ src, at }) => {
      const v = document.createElement("video");
      v.muted = true;
      v.src = src;
      try {
        await new Promise((ok, fail) => {
          v.onloadedmetadata = ok;
          v.onerror = fail;
        });
        v.currentTime = v.duration * at;
        await new Promise((ok) => (v.onseeked = ok));
        const c = document.createElement("canvas");
        c.width = v.videoWidth;
        c.height = v.videoHeight;
        c.getContext("2d").drawImage(v, 0, 0);
        return c.toDataURL("image/jpeg", 0.82);
      } catch {
        return null;
      }
    }, { src: `/media/reels/${file}`, at: frac });
    if (data) break;
  }
  if (!data) {
    console.log(`skip ${id}: no decodable source in this browser`);
    continue;
  }
  await writeFile(new URL(`reel-${id}.jpg`, dir), Buffer.from(data.split(",")[1], "base64"));
  console.log(`poster ${id}`);
}
await browser.close();
