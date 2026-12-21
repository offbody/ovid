import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
} from "node:fs";
import { join } from "node:path";

if (!existsSync("dist")) {
  throw new Error("dist directory was not created by Vite");
}

mkdirSync("build", { recursive: true });

for (const entry of readdirSync("build")) {
  if (entry !== "sites-vite-plugin.ts") {
    rmSync(join("build", entry), { recursive: true, force: true });
  }
}

function copyTree(source, target) {
  mkdirSync(target, { recursive: true });
  for (const entry of readdirSync(source, { withFileTypes: true })) {
    const sourcePath = join(source, entry.name);
    const targetPath = join(target, entry.name);
    if (entry.isDirectory()) {
      copyTree(sourcePath, targetPath);
    } else {
      copyFileSync(sourcePath, targetPath);
    }
  }
}

copyTree("dist", "build");
