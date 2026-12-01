import { defineConfig, devices } from "@playwright/test";
import { existsSync } from "node:fs";

// Test credentials come from the developer's .env.local (never committed); CI sets them as secrets.
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const PORT = 3100;
const testEnv = {
  DATABASE_URL: "file:data/e2e.db",
  SITE_URL: `http://localhost:${PORT}`,
  SESSION_SECRET: process.env.SESSION_SECRET ?? "e2e-only-secret-e2e-only-secret-e2e-only",
  ADMIN_EMAIL: process.env.ADMIN_EMAIL ?? "admin@e2e.local",
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD ?? "e2e-only-password-123",
  STRIPE_SECRET_KEY: "", // pay-on-site mode, no network calls in tests
  NEXT_DIST_DIR: ".next-e2e",
};
Object.assign(process.env, testEnv);

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: false, // one shared test database
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, locale: "pl-PL", trace: "retain-on-failure" },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `node -e "require('fs').rmSync('data/e2e.db',{force:true})" && npx drizzle-kit migrate && npx tsx scripts/seed.ts && npx next build && npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 400_000,
    env: testEnv,
  },
});
