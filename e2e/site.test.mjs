// End-to-end checks for the live behaviour of this demo site.
// Run: npm run build && npm run test:e2e   (or: npm run test:e2e -- <deployed url>)
import { startSite, launch, runner } from "./harness.mjs";
const { base: BASE, stop } = await startSite("/heraklion-holiday-house/");
const browser = await launch();
const { check: ok, done } = runner();
const URL = BASE;

// ---------- Desktop ----------
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(e.message));
await page.goto(URL, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);

const fw = await page.evaluate(() => {
  const span = document.querySelector("#about h2 span");
  const h2 = document.querySelector("#about h2");
  return { span: getComputedStyle(span).fontWeight, h2: getComputedStyle(h2).fontWeight,
    loaded: document.fonts.check('italic 600 48px "Cormorant Garamond"') };
});
ok("Italic word same weight as heading", fw.span === fw.h2 && fw.loaded, JSON.stringify(fw));

await page.keyboard.press("Tab");
const skip = await page.evaluate(() => { const a = document.activeElement; const r = a.getBoundingClientRect(); return { text: a.textContent, top: r.top }; });
ok("Skip link visible on first Tab", skip.text === "Skip to content" && skip.top >= 0, JSON.stringify(skip));

// Calendar: find two enabled days 2 apart in the same month with nothing booked between
await page.locator("#availability").scrollIntoViewIfNeeded();
const pick = await page.evaluate(() => {
  const months = [...document.querySelectorAll(".cal .rdp-month")];
  for (const [mi, m] of months.entries()) {
    const days = [...m.querySelectorAll("button.rdp-day")];
    for (let i = 0; i + 3 < days.length; i++) {
      const run = days.slice(i, i + 4);
      if (run.every((d) => !d.disabled)) return { mi, a: i, b: i + 3 };
    }
  }
});
const monthDays = (mi) => page.locator(".cal .rdp-month").nth(mi).locator("button.rdp-day");
await monthDays(pick.mi).nth(pick.a).click();
await monthDays(pick.mi).nth(pick.b).click();
const summary = await page.locator("#availability div[aria-live].border").innerText();
const reqBtn = page.getByRole("button", { name: "Request these dates" });
ok("Calendar range selection shows 3 nights", /3 nights/.test(summary), summary.replace(/\n/g, " | "));
ok("Request button enabled after selection", await reqBtn.isEnabled());

await reqBtn.click();
await page.waitForTimeout(900);
const form = await page.evaluate(() => ({ ci: document.getElementById("checkin").value, co: document.getElementById("checkout").value, focus: document.activeElement?.id }));
ok("Dates carried into form and name focused", !!form.ci && !!form.co && form.focus === "name", JSON.stringify(form));

// Overlap: select a range across a booked day → should restart
await page.getByRole("button", { name: "Clear dates" }).click();
const span = await page.evaluate(() => {
  const days = [...document.querySelectorAll(".cal .rdp-month:first-child button.rdp-day, .cal .rdp-month:first-child button.rdp-day")];
  const all = [...document.querySelectorAll(".cal .rdp-month")][1].querySelectorAll("button.rdp-day");
  const arr = [...all];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].disabled) continue;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j].disabled) { const k = arr.slice(j).findIndex((d) => !d.disabled); if (k > 0) return { a: i, b: j + k }; break; }
    }
  }
});
if (span) {
  await monthDays(1).nth(span.a).click();
  await monthDays(1).nth(span.b).click();
  const s2 = await page.locator("#availability div[aria-live].border").innerText();
  ok("Range across booked days is refused (restarts)", /pick your departure/i.test(s2), s2.replace(/\n/g, " | "));
} else ok("Range across booked days is refused", false, "no test span found");

// Form validation
if (await page.getByRole("button", { name: "Clear dates" }).isVisible()) await page.getByRole("button", { name: "Clear dates" }).click();
await page.locator("#contact").scrollIntoViewIfNeeded();
await page.getByRole("button", { name: "Send request" }).click();
const errs = await page.locator('#contact [id$="-error"]').count();
const f1 = await page.evaluate(() => document.activeElement?.id);
ok("Empty submit shows errors and focuses first field", errs === 4 && f1 === "name", `${errs} errors, focus=${f1}`);
await page.fill("#name", "Anna de Vries");
await page.fill("#email", "anna@");
await page.getByRole("button", { name: "Send request" }).click();
ok("Incomplete email rejected", (await page.locator("#email-error").count()) === 1);
await page.fill("#email", "anna@example.com");
await monthDays(pick.mi).nth(pick.a).click();
await monthDays(pick.mi).nth(pick.b).click();
await page.locator("#contact").scrollIntoViewIfNeeded();
await page.getByRole("button", { name: "Send request" }).click();
const status = await page.locator('#contact [role="status"]').innerText().catch(() => "");
ok("Valid submit shows confirmation", /Thank you, Anna/.test(status), status.split("\n")[0]);

// Gallery lightbox
await page.locator("#gallery").scrollIntoViewIfNeeded();
const tile = page.locator("#gallery ul button").first();
await tile.click();
const dlg = page.getByRole("dialog");
ok("Lightbox opens", await dlg.isVisible());
const c1 = await dlg.locator("figcaption .tabular").innerText();
await page.keyboard.press("ArrowRight");
const c2 = await dlg.locator("figcaption .tabular").innerText();
ok("Arrow key moves to next photo", c1.replace(/\s/g,"") === "1/8" && c2.replace(/\s/g,"") === "2/8", `${c1} → ${c2}`);
await page.keyboard.press("Escape");
await page.waitForTimeout(300);
const back = await page.evaluate(() => document.activeElement?.getAttribute("aria-label") || "");
ok("Esc closes and returns focus to photo", !(await dlg.isVisible()) && back.startsWith("Enlarge photo"), back);

ok("No console errors (desktop)", errors.length === 0, errors.join(" | "));

// ---------- Mobile ----------
const m = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
await m.goto(URL, { waitUntil: "networkidle" });
const ov = await m.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
ok("No horizontal overflow at 390px", ov <= 0, `${ov}px`);
const menu = m.getByRole("button", { name: "Open menu" });
await menu.tap();
ok("Mobile menu opens (aria-expanded)", (await m.getByRole("button", { name: "Close menu" }).getAttribute("aria-expanded")) === "true");
await m.keyboard.press("Escape");
ok("Mobile menu closes with Esc", await m.getByRole("button", { name: "Open menu" }).isVisible());
const small = await m.evaluate(() => [...document.querySelectorAll("a,button,input,select,textarea")].filter((el) => {
  const r = el.getBoundingClientRect(); const st = getComputedStyle(el);
  if (!r.width || st.visibility === "hidden" || el.closest("[hidden]") || el.closest(".rdp")) return false;
  if (el.tagName === "A" && el.closest("p,li") && !el.className.includes("btn")) return false;
  return r.height < 40 || r.width < 40;
}).map((el) => `${el.tagName}:${(el.textContent||el.getAttribute("aria-label")||"").trim().slice(0,25)} ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`));
ok("Touch targets ≥ 40px (outside calendar & inline links)", small.length === 0, small.join(", "));

await browser.close(); stop(); done();
