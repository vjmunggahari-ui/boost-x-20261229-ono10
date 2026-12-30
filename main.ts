// Boost-X entry (Node 22, standard library only, no network).
// Copies POSTS.json to the output directory, reads it back, and
// validates it holds 1-4 distinct X post addresses. The entry is
// the posts: four quote posts from @Indraono1990 answering different
// newest @makefunai posts, each carrying @makefunai and the play
// code, each target liked by the same account.
// Run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const raw = readFileSync(join(botDir, 'POSTS.json'));
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), raw);
const parsed = JSON.parse(readFileSync(join(outputDir, 'POSTS.json'), 'utf8'));
const posts = parsed.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must hold 1 to 4 posts');
  process.exit(1);
}
for (const p of posts) {
  if (typeof p !== 'string' || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(p)) {
    console.error(`bad post address: ${JSON.stringify(p)}`);
    process.exit(1);
  }
}
if (new Set(posts).size !== posts.length) {
  console.error('POSTS.json posts must be distinct');
  process.exit(1);
}
console.log(`POSTS.json ok: ${posts.length} distinct posts`);
