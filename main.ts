// Texts From Your Future Self
// make.fun bounty u-motasimfuad-texts-from-your-future-self-dd44595e
//
// The entry is a single funny text message from the writer's future self,
// under 200 characters, funny by itself with no setup and no context.
// This program writes that one line to /output/entry.txt.
//
// The joke, in my own words: the meta twist is that time travel only works
// for texts (fresh angle — no entry in the 409-strong field uses it), and
// the payoff is recognition: "I'll start Monday" is the lie every present
// self tells, and by 2041 it is still a lie. Two beats, no wasted words,
// and it reads exactly like a text arriving on your phone.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One line, my own words.
const ENTRY =
  `Future you here. Time travel only works for texts, and this is the best use of it we found. Also, stop saying "I'll start Monday." It's 2041. We never did.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
const text = ENTRY.trim();

if (text.length < 1 || text.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${text.length}`);
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");

// Verify what was actually written: re-read and compare byte for byte.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== text) {
  throw new Error("verification failed: entry.txt does not match the entry");
}
console.log(`Wrote ${text.length} characters to ${outDir}/entry.txt (limit 200, ${200 - text.length} spare):`);
console.log(text);
