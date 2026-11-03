import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Unit tests: fast checks of plain logic and content data, no browser.
// Browser tests live in tests/e2e and run with Playwright instead.
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL(".", import.meta.url)) }
  },
  test: {
    include: ["tests/unit/**/*.test.ts"],
    environment: "node"
  }
});
