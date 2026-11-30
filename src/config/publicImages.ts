import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

export function listPublicImages<Directory extends `/images/${string}`>(directory: Directory) {
  const folder = join(process.cwd(), "public", directory);
  if (!existsSync(folder)) return [];

  return readdirSync(folder, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(webp|jpe?g|png)$/i.test(entry.name))
    .map((entry) => entry.name)
    .sort((first, second) => first.localeCompare(second, "en", { numeric: true }))
    .map<`${Directory}/${string}`>((name) => `${directory}/${name}`);
}

export function versionedPublicImage(path: `/images/${string}`) {
  const file = statSync(join(process.cwd(), "public", path), { throwIfNoEntry: false });
  if (!file?.isFile()) return undefined;
  const version = `${Math.trunc(file.mtimeMs).toString(36)}-${file.size.toString(36)}`;
  return `${path.split("/").map(encodeURIComponent).join("/")}?v=${version}`;
}
