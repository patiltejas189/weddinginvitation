import { cpSync, mkdirSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const outputDirectory = resolve("dist");

rmSync(outputDirectory, { recursive: true, force: true });
mkdirSync(outputDirectory, { recursive: true });

for (const item of ["index.html", "manus-routes.json", "css", "js", "assets"]) {
  cpSync(resolve(item), resolve(outputDirectory, item), { recursive: true });
}
