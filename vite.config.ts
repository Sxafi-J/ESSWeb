// The Lovable wrapper already installs TanStack Start, React, Tailwind, and Nitro.
// Do not install those Vite plugins a second time.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isLovableSandbox =
  process.env.LOVABLE_SANDBOX === "1" || !!process.env.DEV_SERVER__PROJECT_PATH;

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  // In Lovable's own sandbox, retain the original platform adapter.
  // For Vercel, emit its functions/static files (rather than Cloudflare output).
  ...(!isLovableSandbox && {
    nitro: {
      preset: "vercel",
      output: {
        dir: ".vercel/output",
        serverDir: ".vercel/output/functions/__server.func",
        publicDir: ".vercel/output/static",
      },
    },
  }),
});
