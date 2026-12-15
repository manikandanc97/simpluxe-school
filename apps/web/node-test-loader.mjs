import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "next/server") {
      return nextResolve("next/server.js", context);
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
