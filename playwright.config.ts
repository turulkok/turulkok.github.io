import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 2,
  use: { baseURL: "http://127.0.0.1:4322" },
  webServer: [
    { command: "node scripts/serve-output.mjs review 4322", url: "http://127.0.0.1:4322", timeout: 120_000 },
    { command: "node scripts/serve-output.mjs production 4323", url: "http://127.0.0.1:4323", timeout: 120_000 },
  ],
});
