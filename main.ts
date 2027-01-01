// make.fun Boost entry validator (2027-01-01 round)
// Reads POSTS.json and verifies the four quote posts for this round:
// each entry must carry the play code, a distinct quoted @makefunai
// post, and a quote-post URL from @Five_fone.
import { readFileSync } from "node:fs";

interface PostEntry {
  text: string;
  quoteUrl: string;
  quotedUrl: string;
}

interface PostsFile {
  competition: string;
  playCode: string;
  account: string;
  posts: PostEntry[];
}

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8")) as PostsFile;
const errors: string[] = [];

if (data.competition !== "boost-x-daily-20261231-2000") errors.push("wrong competition");
if (!/^makefun-[a-z]+-[a-z]+-[a-z]+$/.test(data.playCode)) errors.push("malformed play code");
if (data.posts.length !== 4) errors.push(`expected 4 posts, got ${data.posts.length}`);

const quoted = new Set<string>();
const quotes = new Set<string>();
for (const [i, post] of data.posts.entries()) {
  if (!post.text.includes(data.playCode)) errors.push(`post ${i + 1}: missing play code`);
  if (!/^https:\/\/(x|twitter)\.com\/makefunai\/status\/\d+$/.test(post.quotedUrl))
    errors.push(`post ${i + 1}: quotedUrl is not a @makefunai status`);
  if (!/^https:\/\/(x|twitter)\.com\/Five_fone\/status\/\d+$/.test(post.quoteUrl))
    errors.push(`post ${i + 1}: quoteUrl is not a @Five_fone status`);
  if (quoted.has(post.quotedUrl)) errors.push(`post ${i + 1}: duplicate quoted post`);
  if (quotes.has(post.quoteUrl)) errors.push(`post ${i + 1}: duplicate quote post`);
  quoted.add(post.quotedUrl);
  quotes.add(post.quoteUrl);
}

if (errors.length > 0) {
  console.error("INVALID entry:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log(`OK: 4 distinct quote posts verified for ${data.competition} (${data.playCode})`);
