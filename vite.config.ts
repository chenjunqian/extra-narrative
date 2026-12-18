import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

const VIRTUAL_MODULE_ID = "virtual:project-data";
const RESOLVED_VIRTUAL_MODULE_ID = `\0${VIRTUAL_MODULE_ID}`;

function loadProjectData() {
  const projectRoot = process.cwd();
  const resourcePath = path.join(
    projectRoot,
    "public/project/lottiejson/project-resource.json"
  );
  const detailBaseDir = path.join(projectRoot, "public/project/detail");

  const resourceRaw = fs.readFileSync(resourcePath, "utf-8");
  const resourceJson = JSON.parse(resourceRaw) as {
    LottieOptions: unknown[];
  };
  const projects = Array.isArray(resourceJson.LottieOptions)
    ? resourceJson.LottieOptions
    : [];

  const projectDetails: Record<string, unknown> = {};
  const hash = createHash("sha256");
  hash.update(resourceRaw);

  if (fs.existsSync(detailBaseDir)) {
    const entries = fs
      .readdirSync(detailBaseDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();

    for (const slug of entries) {
      const detailPath = path.join(detailBaseDir, slug, "project-detail.json");
      if (!fs.existsSync(detailPath)) continue;
      const detailRaw = fs.readFileSync(detailPath, "utf-8");
      hash.update(slug);
      hash.update(detailRaw);
      projectDetails[slug] = JSON.parse(detailRaw);
    }
  }

  const buildId = hash.digest("hex").slice(0, 10);

  return `export const projects = ${JSON.stringify(projects)};\n` +
    `export const projectDetails = ${JSON.stringify(projectDetails)};\n` +
    `export const buildId = ${JSON.stringify(buildId)};\n`;
}

function projectDataPlugin(): Plugin {
  const projectDir = path.resolve(process.cwd(), "public/project");

  return {
    name: "virtual-project-data",
    resolveId(id) {
      if (id === VIRTUAL_MODULE_ID) {
        return RESOLVED_VIRTUAL_MODULE_ID;
      }
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_MODULE_ID) {
        return loadProjectData();
      }
    },
    configureServer(server) {
      const onFileChange = (filePath: string) => {
        if (
          filePath.startsWith(projectDir) &&
          filePath.endsWith(".json")
        ) {
          const mod = server.moduleGraph.getModuleById(
            RESOLVED_VIRTUAL_MODULE_ID
          );
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
          }
          server.ws.send({ type: "full-reload" });
        }
      };

      server.watcher.add(projectDir);
      server.watcher.on("change", onFileChange);
      server.watcher.on("add", onFileChange);
      server.watcher.on("unlink", onFileChange);
    },
  };
}

export default defineConfig({
  plugins: [projectDataPlugin(), tailwindcss(), cloudflare()],
  environments: {
    client: {
      build: {
        rollupOptions: {
          input: {
            lottie: "src/client/lottie.ts",
            styles: "src/styles/app.css",
          },
          output: {
            entryFileNames: "assets/[name].js",
            chunkFileNames: "assets/[name]-[hash].js",
            assetFileNames: "assets/[name][extname]",
          },
        },
      },
    },
  },
});
