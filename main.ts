import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You water the coffee machine more than me, and I am the one dying of thirst.";

if (LINE.length < 1 || LINE.length > 140 || LINE.split(/\s+/).length > 20) {
  console.error("Invalid line: must be 1-140 characters and at most 20 words.");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
chmodSync("/output", 0o755);
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
