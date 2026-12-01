import { expect, test, type Page } from "@playwright/test";

const email = process.env.ADMIN_EMAIL!;
const password = process.env.ADMIN_PASSWORD!;

async function login(page: Page) {
  await page.goto("/admin/logowanie");
  await page.getByLabel("E-mail").fill(email);
  await page.getByLabel("Hasło").fill(password);
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await expect(page.getByRole("heading", { name: "Pulpit" })).toBeVisible();
}

test.describe("admin", () => {
  test("admin pages require a session", async ({ page }) => {
    for (const path of ["/admin", "/admin/uslugi", "/admin/zamowienia", "/admin/zapytania", "/admin/uslugi/1"]) {
      await page.goto(path);
      await expect(page).toHaveURL(/\/admin\/logowanie$/);
    }
  });

  test("wrong password is rejected without saying which field was wrong", async ({ page }) => {
    await page.goto("/admin/logowanie");
    await page.getByLabel("E-mail").fill(email);
    await page.getByLabel("Hasło").fill("definitely-wrong");
    await page.getByRole("button", { name: "Zaloguj się" }).click();
    await expect(page.locator(".form-status--error")).toHaveText("Nieprawidłowy e-mail lub hasło.");
  });

  test("owner sets a price and the service becomes buyable on the site", async ({ page }) => {
    await login(page);
    await page.getByRole("link", { name: "Usługi i ceny" }).click();
    await page.getByRole("row", { name: /Mycie dachu/ }).getByRole("link", { name: "Edytuj" }).click();
    await page.getByLabel("Rodzaj ceny").selectOption("fixed");
    await page.getByLabel("Cena brutto (zł)").fill("450");
    await page.getByLabel("Jednostka").fill("usługa");
    await page.getByRole("button", { name: "Zapisz zmiany" }).click();
    await expect(page.getByRole("status")).toContainText("Zapisano");

    await page.goto("/uslugi/mycie-dachu");
    await expect(page.getByText("450 zł").first()).toBeVisible();
    await expect(page.getByRole("button", { name: "Dodaj do koszyka" })).toBeVisible();
  });

  test("owner hides a service and adds a new one", async ({ page }) => {
    await login(page);
    await page.goto("/admin/uslugi");
    const row = page.getByRole("row", { name: /Nawożenie/ });
    await row.getByRole("button", { name: "Ukryj" }).click();
    await expect(row).toContainText("Ukryta");
    await page.goto("/uslugi");
    await expect(page.getByRole("heading", { name: "Nawożenie trawnika i krzewów" })).toHaveCount(0);
    await page.goto("/admin/uslugi");
    await row.getByRole("button", { name: "Pokaż" }).click(); // leave shared test data as found
    await expect(row).toContainText("Widoczna");

    await page.goto("/admin/uslugi/nowa");
    await page.getByLabel("Nazwa usługi").fill("Mycie okien");
    await page.getByLabel("Dział").selectOption({ label: "Mycie ciśnieniowe" });
    await page.getByLabel("Kod w katalogu").fill("MY-09");
    await page.getByLabel(/Krótki opis/).fill("Okna bez smug, w domu i w firmie.");
    await page.getByLabel("Pełny opis").fill("Myjemy okna, ramy i parapety w domach i biurach.");
    await page.getByRole("button", { name: "Dodaj usługę" }).click();
    await expect(page.getByRole("status")).toContainText("Zapisano");
    await page.goto("/uslugi/mycie-okien");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Mycie okien");

    await page.goto("/admin/uslugi");
    page.once("dialog", (d) => d.accept());
    await page.getByRole("row", { name: /Mycie okien/ }).getByRole("button", { name: /Usuń/ }).click();
    await expect(page.getByRole("status")).toContainText("usunięta");
  });

  test("orders and quote requests appear in the panel", async ({ page }) => {
    await login(page);
    await page.getByRole("link", { name: /Zapytania/ }).click();
    await expect(page.getByRole("heading", { name: "Zapytania o wycenę" })).toBeVisible();
    await page.getByRole("link", { name: /Zamówienia/ }).click();
    await expect(page.getByRole("heading", { name: "Zamówienia" })).toBeVisible();
  });
});
