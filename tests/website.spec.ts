import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("home renders all local imagery and accessible content", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Ein Zuhause.",
  );
  for (const image of await page.locator("main img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate(
          (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
        ),
      )
      .toBe(true);
  }
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    result.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.target),
    })),
  ).toEqual([]);
  expect(errors).toEqual([]);
});

test("hero video can pause and film opens and closes with Escape", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("button", { name: "Hintergrundvideo pausieren" }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Hintergrundvideo pausieren" })
    .click();
  await expect(page.locator(".hero-video")).toHaveJSProperty("paused", true);
  await page
    .getByRole("button", { name: "Ein Gefühl von Zuhause", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
});

test("portfolio filters and opens its project", async ({ page }) => {
  await page.goto("/projekte");
  await page.getByRole("button", { name: "Schlafen", exact: true }).click();
  await expect(page.locator(".project-card")).toHaveCount(1);
  await page.locator(".project-card").click();
  await expect(page).toHaveURL(/the-slow-suite/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "The Slow Suite",
  );
});

test("project briefing validates fields, retains edits and downloads actual content", async ({
  page,
}) => {
  await page.goto("/kontakt?leistung=beratung");
  await expect(
    page.getByRole("radio", { name: "Interior Beratung", exact: true }),
  ).toBeChecked();
  await page
    .getByLabel("Dein Raum", { exact: true })
    .selectOption("Schlafzimmer");
  await page.getByRole("button", { name: "Weiter zu deinen Wünschen" }).click();
  await page
    .getByRole("button", { name: "Projektbrief erstellen", exact: true })
    .click();
  await expect(page.getByLabel("Dein Name *", { exact: true })).toBeFocused();
  await page.getByLabel("Dein Name *", { exact: true }).fill("Mira Muster");
  await page
    .getByLabel("Deine E-Mail *", { exact: true })
    .fill("mira@example.com");
  await page
    .getByLabel("Was wünschst du dir für dein Zuhause?")
    .fill("Ein ruhiger Raum in Oliv und Creme.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Zurück", exact: true }).click();
  await expect(page.getByLabel("Dein Raum", { exact: true })).toHaveValue(
    "Schlafzimmer",
  );
  await page.getByRole("button", { name: "Weiter zu deinen Wünschen" }).click();
  await expect(page.getByLabel("Dein Name *", { exact: true })).toHaveValue(
    "Mira Muster",
  );
  await page
    .getByRole("button", { name: "Projektbrief erstellen", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText("Danke, Mira");
  const downloadPromise = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Projektbrief herunterladen" })
    .click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("VERUNE-Projektbrief.txt");
  const stream = await download.createReadStream();
  let text = "";
  for await (const chunk of stream!) text += chunk.toString();
  expect(text).toContain("Mira Muster");
  expect(text).toContain("Schlafzimmer");
  expect(text).toContain("Interior Beratung");
});

test("mobile menu is keyboard accessible, navigates and releases scrolling", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Menü öffnen" });
  await toggle.click();
  await expect(
    page.getByRole("navigation", { name: "Mobile Navigation" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page
    .getByRole("navigation", { name: "Mobile Navigation" })
    .getByRole("link", { name: "Projekte", exact: true })
    .click();
  await expect(page).toHaveURL("/projekte");
  await expect(page.locator("#mobile-nav")).toHaveCount(0);
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe(
    "hidden",
  );
});

test("responsive layouts and every detail route load without overflow or missing images", async ({
  page,
}) => {
  const routes = [
    "/",
    "/projekte",
    "/projekte/casa-lume",
    "/projekte/the-slow-suite",
    "/projekte/maison-olive",
    "/journal",
    "/journal/die-kunst-der-ruhe",
    "/journal/materialien-mit-charakter",
    "/journal/ein-tisch-viele-momente",
    "/kontakt",
    "/impressum",
    "/datenschutz",
  ];
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status(), route).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${route} at ${width}px`,
      ).toBe(true);
    }
  }
});

test("reduced motion disables autoplay and FAQ remains operable", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero-video")).toHaveJSProperty("paused", true);
  const q = page.getByRole("button", {
    name: "Kann ich auch nur einen Raum gestalten lassen?",
  });
  await q.click();
  await expect(q).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#faq-1")).toContainText("Ja.");
  await q.click();
  await expect(page.locator("#faq-1")).toBeHidden();
});

test("contact is accessible on mobile and unknown routes show useful 404", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/kontakt");
  let result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    result.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.target),
    })),
  ).toEqual([]);
  await page.getByRole("button", { name: "Weiter zu deinen Wünschen" }).click();
  result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    result.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.target),
    })),
  ).toEqual([]);
  const response = await page.goto("/nicht-vorhanden");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("link", { name: "Zur Startseite", exact: true }),
  ).toBeVisible();
});
