import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.tsx" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "extra-narrative",
    compatibilityDate: "2026-12-18",
    entrypoint,
    domains: ["extranarrative.work", "www.extranarrative.work"],
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "none",
    },
    observability: {
      enabled: true,
      logs: {
        enabled: true,
        invocationLogs: true,
      },
    },
    env: {
      CF_WEB_ANALYTICS_TOKEN: bindings.text(
        process.env.CF_WEB_ANALYTICS_TOKEN ?? "e2af21fae20a479d94d9356c4d20c77c"
      ),
    },
  },
});
