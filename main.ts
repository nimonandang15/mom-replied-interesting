import { mkdirSync, writeFileSync } from "node:fs";

const reply =
  "Mom just read all 214 messages and replied only: 'Interesting.' Nobody here is brave enough to type next.";

const wordCount = reply.trim().split(/\s+/).length;
if (wordCount > 25) throw new Error(`reply runs ${wordCount} words, over the 25-word cap`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", reply, "utf8");
