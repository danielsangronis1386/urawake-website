// Records a short scripted walkthrough of each live project website.
// Usage: node scripts/record-project-videos.mjs [slug]
// Output: raw .webm files in scripts/.video-tmp/, then encoded to mp4 with ffmpeg.
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("scripts/.video-tmp");
const VIEWPORT = { width: 1440, height: 900 };

const SITES = [
    { slug: "cajamarca", url: "https://cajamarca.com/", pages: ["/things-to-do", "/food-dining"] },
    { slug: "eliots-adventures", url: "https://www.eliotsadventures.com/", pages: ["/tours", "/taxi"] },
    { slug: "tourstodo-pr", url: "https://tourstodopr.com/", pages: ["/tours", "/faqs"] },
];

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Smooth, eased scroll so the recording reads like a person browsing.
async function glide(page, distance, ms = 3000) {
    await page.evaluate(
        ({ distance, ms }) =>
            new Promise((resolve) => {
                const start = window.scrollY;
                const max = document.documentElement.scrollHeight - window.innerHeight;
                const target = Math.max(0, Math.min(max, start + distance));
                const t0 = performance.now();
                const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
                const step = (now) => {
                    const t = Math.min(1, (now - t0) / ms);
                    window.scrollTo(0, start + (target - start) * ease(t));
                    if (t < 1) requestAnimationFrame(step);
                    else resolve();
                };
                requestAnimationFrame(step);
            }),
        { distance, ms }
    );
}

async function goTo(page, href) {
    const link = page.locator(`header a[href="${href}"], nav a[href="${href}"]`).first();
    try {
        await glide(page, -100000, 1200);
        await link.hover({ timeout: 3000 });
        await wait(400);
        await link.click({ timeout: 3000 });
    } catch {
        await page.goto(new URL(href, page.url()).href);
    }
    await page.waitForLoadState("load", { timeout: 20000 }).catch(() => {});
    await wait(1500);
}

async function record(site) {
    const browser = await chromium.launch();
    const context = await browser.newContext({
        viewport: VIEWPORT,
        deviceScaleFactor: 1,
        recordVideo: { dir: OUT, size: VIEWPORT },
    });
    // Keep newsletter / discount popups out of the recording.
    await context.addInitScript(() => {
        try { sessionStorage.setItem("popup_shown", "1"); } catch {}
        const zap = () => {
            document.querySelectorAll("input[type=email], input[placeholder*='mail' i]").forEach((input) => {
                if (input.closest("footer, form[role=search]")) return;
                let n = input;
                while (n && n !== document.body) {
                    // Hide rather than remove: removing React-owned nodes crashes the app.
                    if (getComputedStyle(n).position === "fixed") {
                        n.style.setProperty("display", "none", "important");
                        return;
                    }
                    n = n.parentElement;
                }
            });
            if (document.body) document.body.style.overflow = "";
        };
        new MutationObserver(zap).observe(document, { childList: true, subtree: true });
    });
    const t0 = Date.now();
    const page = await context.newPage();
    await page.goto(site.url, { waitUntil: "load", timeout: 60000 }).catch(() => {});
    await wait(1500);
    const trim = (Date.now() - t0) / 1000 - 0.3;
    await wait(1000);

    await glide(page, 900, 2600);
    await wait(700);
    await glide(page, 1100, 3000);
    await wait(700);

    for (const href of site.pages) {
        await goTo(page, href);
        await glide(page, 800, 2600);
        await wait(700);
        await glide(page, 900, 2800);
        await wait(700);
    }

    await glide(page, -100000, 2000);
    await wait(1200);

    const video = page.video();
    await context.close();
    await browser.close();
    const dest = path.join(OUT, `${site.slug}.webm`);
    fs.renameSync(await video.path(), dest);
    fs.writeFileSync(path.join(OUT, `${site.slug}.trim`), trim.toFixed(2));
    console.log("recorded", dest, "trim", trim.toFixed(2));
}

fs.mkdirSync(OUT, { recursive: true });
const only = process.argv[2];
for (const site of SITES.filter((s) => !only || s.slug === only)) {
    await record(site);
}
