import { existsSync } from "node:fs";
import path from "node:path";

const extensions = ["jpg", "jpeg", "png", "webp", "avif"];

/**
 * Finds public/<folder>/<name>.<ext>. Returns its web address, or null when the
 * file has not been added yet, in which case the page shows a placeholder.
 * Only call this from server components that are rendered at build time.
 */
export function findImage(folder: "projects" | "events" | "teaching", name: string) {
  for (const ext of extensions) {
    const file = `${name}.${ext}`;
    if (existsSync(path.join(process.cwd(), "public", folder, file))) {
      return `/${folder}/${file}`;
    }
  }
  return null;
}
