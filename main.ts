import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");

let out = raw;
try {
  const data = JSON.parse(raw);
  const posts = Array.isArray(data.posts)
    ? data.posts.filter((p) => typeof p === "string")
    : [];
  out = JSON.stringify({ posts }) + "\n";
} catch {
  out = raw;
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/POSTS.json`, out);
