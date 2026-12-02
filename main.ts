// Late Line, Big Laugh — one-line excuse for being late to work.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const LINE =
  "Sorry I'm late — the lift died with me inside, and I spent forty minutes networking with the emergency button.";

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "entry.txt"), LINE, "utf8");
