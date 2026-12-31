import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

const extensions = ["jpg", "jpeg", "png", "webp", "avif"];

/**
 * Finds public/<folder>/<name>.<ext>. Returns its web address, or null when the
 * file has not been added yet, in which case the page shows a placeholder.
 * Only call this from server components that are rendered at build time.
 */
export function findImage(folder: "projects" | "events" | "teaching", name: string) {
  // Illustrations (.svg) come last, so a real photo with the same name replaces them.
  for (const ext of [...extensions, "svg"]) {
    const file = `${name}.${ext}`;
    if (existsSync(path.join(process.cwd(), "public", folder, file))) {
      return `/${folder}/${encodeURIComponent(file)}`;
    }
  }
  return null;
}

/**
 * Lists every photo in public/students/<folder>, ordered by file name.
 * The caption comes from the file name: "01-line-follower-robot.jpg" becomes
 * "Line follower robot".
 */
export function listStudentPhotos(folder: "classes" | "projects" | "awards") {
  const directory = path.join(process.cwd(), "public", "students", folder);
  if (!existsSync(directory)) return [];

  return readdirSync(directory)
    .filter((file) =>
      extensions.includes(path.extname(file).slice(1).toLowerCase()),
    )
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    .map((file) => {
      const words = path
        .parse(file)
        .name.replace(/^\d+[-_ ]+/, "")
        .replace(/[-_]+/g, " ")
        .trim();
      return {
        src: `/students/${folder}/${encodeURIComponent(file)}`,
        caption: words.charAt(0).toUpperCase() + words.slice(1),
      };
    });
}
