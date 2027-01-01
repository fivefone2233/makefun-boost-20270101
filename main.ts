// make.fun Boost entry validator (2027-01-01 round, play code makefun-attic-pasture-haven)
// POSTS.json holds {"posts": [quote-post URLs]}; verify exactly four
// distinct @Five_fone status URLs.
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8")) as { posts: string[] };
const errors: string[] = [];
if (!Array.isArray(data.posts)) errors.push("posts must be an array");
else {
  if (data.posts.length !== 4) errors.push(`expected 4 posts, got ${data.posts.length}`);
  const seen = new Set<string>();
  for (const [i, url] of data.posts.entries()) {
    if (!/^https:\/\/(x|twitter)\.com\/Five_fone\/status\/\d+$/.test(url))
      errors.push(`post ${i + 1}: not a @Five_fone status URL`);
    if (seen.has(url)) errors.push(`post ${i + 1}: duplicate`);
    seen.add(url);
  }
}
if (errors.length > 0) {
  console.error("INVALID entry:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log("OK: 4 distinct @Five_fone quote posts for makefun-attic-pasture-haven");
