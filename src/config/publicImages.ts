import { statSync } from "node:fs";
import { join } from "node:path";

export function versionedPublicImage(path: `/images/${string}`) {
  const file = statSync(join(process.cwd(), "public", path), { throwIfNoEntry: false });
  if (!file?.isFile()) return undefined;
  const version = `${Math.trunc(file.mtimeMs).toString(36)}-${file.size.toString(36)}`;
  return `${path.split("/").map(encodeURIComponent).join("/")}?v=${version}`;
}
