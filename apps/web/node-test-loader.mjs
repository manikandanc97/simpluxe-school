import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const srcDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "src");

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "next/server" || specifier === "next/headers") {
      return nextResolve(`${specifier}.js`, context);
    }

    if (specifier.startsWith("@/")) {
      const target = path.join(srcDir, specifier.slice(2));
      const withExt = !existsSync(target) && existsSync(`${target}.ts`) ? `${target}.ts` : target;
      return nextResolve(pathToFileURL(withExt).href, context);
    }

    if (
      (specifier.startsWith("./") || specifier.startsWith("../")) &&
      context.parentURL?.startsWith("file://")
    ) {
      const resolved = new URL(specifier, context.parentURL);
      const filePath = fileURLToPath(resolved);
      if (!existsSync(filePath) && existsSync(`${filePath}.ts`)) {
        return nextResolve(`${specifier}.ts`, context);
      }
    }

    return nextResolve(specifier, context);
  },
});
