import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("public site", () => {
  test("home explains the offer and links into the catalogue", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle"); // let hydration finish before clicking client-side links
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Jedna ekipa");
    await page.getByRole("navigation", { name: "Wybierz, czego potrzebujesz" }).getByRole("link", { name: "Wynajem sprzętu" }).click();
    await expect(page).toHaveURL(/\/uslugi#wynajem$/);
    await expect(page.getByRole("heading", { name: "Wynajem sprzętu" })).toBeVisible();
  });

  test("rent equipment: cart → checkout → confirmation", async ({ page }) => {
    await page.goto("/uslugi/wynajem-przyczepki");
    await page.getByRole("button", { name: /Zarezerwuj/ }).click();
    await page.goto("/koszyk");
    await page.getByRole("button", { name: "Więcej: Przyczepka samochodowa" }).click();
    await expect(page.getByText("100 zł").first()).toBeVisible();

    // validation keeps the visitor on the page with field errors
    await page.getByRole("button", { name: "Zamawiam" }).click();
    await expect(page.locator(".form-status--error")).toContainText("Popraw zaznaczone pola");

    await page.getByLabel("Imię i nazwisko").fill("Jan Testowy");
    await page.getByLabel("Telefon").fill("600 000 000");
    await page.getByLabel("E-mail").fill("test@example.com");
    await page.getByLabel(/^Adres/).fill("ul. Testowa 1, Jelenia Góra");
    await page.getByLabel("Od kiedy?").fill("2030-01-15");
    await page.getByRole("checkbox", { name: /Akceptuję/ }).check();
    await page.getByRole("button", { name: "Zamawiam" }).click();

    await expect(page).toHaveURL(/\/zamowienie\/[0-9a-f-]{36}$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Zamówienie przyjęte");
    await expect(page.getByText("Przyczepka samochodowa × 2 doby")).toBeVisible();
    await expect(page.getByRole("link", { name: "Koszyk, 0 pozycji" })).toBeVisible();
  });

  test("prices cannot be tampered with from the browser", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() =>
      localStorage.setItem(
        "ws-cart-v1",
        JSON.stringify([{ serviceId: 1, slug: "mycie-elewacji", name: "Hack", unit: "m²", unitPrice: 1, deposit: 0, quantity: 1 }]),
      ),
    );
    await page.goto("/koszyk");
    await page.getByLabel("Imię i nazwisko").fill("Jan Testowy");
    await page.getByLabel("Telefon").fill("600 000 000");
    await page.getByLabel("E-mail").fill("test@example.com");
    await page.getByLabel(/^Adres/).fill("ul. Testowa 1");
    await page.getByRole("checkbox", { name: /Akceptuję/ }).check();
    await page.getByRole("button", { name: "Zamawiam" }).click();
    // a quote-only service is not buyable, whatever the cart claims
    await expect(page.locator(".form-status--error")).toContainText("nie są już dostępne");
  });

  test("quote request", async ({ page }) => {
    await page.goto("/uslugi/mycie-dachu");
    const form = page.locator("#wycena");
    await form.getByLabel("Imię").fill("Anna");
    await form.getByLabel("Telefon").fill("601 000 000");
    await form.getByLabel(/Co trzeba zrobić/).fill("Mycie dachu z dachówki, około 120 m².");
    await form.getByRole("checkbox").check();
    await form.getByRole("button", { name: "Wyślij zapytanie" }).click();
    await expect(form.getByRole("status")).toContainText("Dziękujemy");
  });

  test("header and footer links navigate cleanly", async ({ page, isMobile }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    if (isMobile) {
      await page.getByRole("button", { name: "Otwórz menu" }).click();
    }
    const nav = page.getByRole("navigation", { name: "Główna" });
    await expect(nav.getByRole("link", { name: "Strona główna" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "Usługi" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "Regulamin" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "Polityka prywatności" })).toBeVisible();
    await expect(nav.getByRole("link", { name: /Zadzwoń/ })).toHaveCount(0);

    await nav.getByRole("link", { name: "Regulamin" }).click();
    await expect(page).toHaveURL(/\/regulamin$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Regulamin");
  });

  test("reel play button stays clickable after mouse hover", async ({ page, isMobile }) => {
    test.skip(isMobile, "Hover test applies to desktop pointer");
    await page.goto("/");
    const reel = page.locator("figure").filter({ hasText: "Schody i taras" });
    const playBtn = reel.getByRole("button", { name: "Odtwórz: Schody i taras" });
    await reel.hover();
    await expect(playBtn).toBeVisible();
    await playBtn.click();
    await expect(reel.locator("video")).toHaveAttribute("controls", "");
  });

  for (const path of ["/", "/uslugi", "/uslugi/wynajem-osuszacza", "/koszyk", "/regulamin", "/polityka-prywatnosci"]) {
    test(`no automatically detectable a11y violations on ${path}`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    });
  }
});
