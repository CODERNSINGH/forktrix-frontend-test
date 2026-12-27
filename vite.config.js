import { defineConfig } from "vite";

// Stamped at build time, so each deploy shows when it was built.
export default defineConfig({
  define: {
    __BUILT_AT__: JSON.stringify(new Date().toISOString()),
    __COMMIT__: JSON.stringify(process.env.COMMIT_REF || ""),
  },
});
