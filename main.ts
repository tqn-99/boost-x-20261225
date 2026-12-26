// Boost-X Daily 20261225 entrypoint.
// Validates POSTS.json (four public X quote URLs) and copies it,
// pretty-printed, into the grader output directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
const posts = data.posts;
if (!Array.isArray(posts) || posts.length !== 4) {
  throw new Error("POSTS.json must hold exactly four post URLs");
}
for (const url of posts) {
  if (typeof url !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
    throw new Error(`invalid X post URL: ${String(url)}`);
  }
}
if (new Set(posts).size !== posts.length) {
  throw new Error("post URLs must be distinct");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), JSON.stringify({ posts }, null, 2) + "\n");
console.log(`Boost-X25 entry ready: ${posts.length} distinct quote URLs validated and copied.`);
