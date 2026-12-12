import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:5189";

export default defineConfig({
  testDir: "./tests",
  use: { baseURL },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 5189 --strictPort",
    url: baseURL,
  },
});
