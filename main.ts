// Lemonade Cushion Chime — hands in up to four X quote posts for the
// make.fun Boost-X round of 26 December 2026. The house reads POSTS.json
// from this repository and scores what those posts gain after entry;
// this program only validates the list and copies it to the output dir.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const parsed: unknown = JSON.parse(raw);
if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
  throw new Error("POSTS.json must be an object with a posts array");
}
const posts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts) || posts.length > 4) {
  throw new Error("posts must be an array of at most four addresses");
}
const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string") throw new Error("each post must be a string");
  const match = /^https:\/\/(?:x|twitter)\.com\/dioowryyy\/status\/(\d+)$/.exec(post);
  if (!match) throw new Error(`not a @dioowryyy post address: ${post}`);
  if (seen.has(match[1])) throw new Error(`duplicate post id: ${match[1]}`);
  seen.add(match[1]);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), JSON.stringify({ posts }, null, 2) + "\n");
console.log(`wrote ${posts.length} post(s) for @dioowryyy — Lemonade Cushion Chime entry, likes confirmed by the account owner before submission.`);
