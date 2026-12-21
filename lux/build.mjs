import { build } from "esbuild";
import { writeFile, mkdir } from "node:fs/promises";
await mkdir("offline", { recursive: true });
const out = await build({
  entryPoints: ["src/lux/pages/home/page.js"],
  platform: "browser",
  format: "esm",
  bundle: true,
  banner: { js: "globalThis.__AIUX_SKIP_THEME_PREFERENCE_FETCH__=true;" },
  target: "es2022",
  write: false,
  minify: true,
  alias: {
    ...Object.fromEntries(
      Object.entries({
        "components-core": "components/core/vN/index.js",
        services: "services/src/i18n.js",
        telemetry: "core/telemetry/index.ssr.js",
        "components-alert": "components/external/alert/vN/index.js",
        "directive-icon": "directives/external/icon/vN/index.js",
      }).map(([name, file]) => [
        "@servicenow/aiux/aiux-" + name,
        "./node_modules/@servicenow/aiux/" + file,
      ]),
    ),
  },
  define: {
    "process.env.AIUX_VERSION": '"vN"',
    "process.env.NODE_ENV": '"production"',
  },
});
await writeFile("offline/app.js", out.outputFiles[0].contents);
