// Self-Incriminating Bug Lines: The Long Comedy Jam
// One subject line for a bug report whose reporter is obviously to blame:
// he wrote thirty-one drafts insulting his boss, and somehow the boss
// received every single one of them. The reporter blames the app.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The app sent my boss all 31 drafts where I called him a raccoon in a suit.";
const MAX_CHARS = 200;

function validateEntry(text: string): void {
  // The gate: UTF-8 text of 1 to 200 characters, not only white space,
  // and one subject line, so no newline may sneak into the entry.
  if (text.trim().length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry length ${text.length} outside 1-${MAX_CHARS}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single subject line");
  }
}

function writeEntry(): string {
  validateEntry(ENTRY);
  const candidates = ["/output", join(process.cwd(), "output")];
  let lastError: unknown = null;
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      const path = join(dir, "entry.txt");
      writeFileSync(path, ENTRY, "utf8");
      return path;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

const written = writeEntry();
console.log(`wrote ${ENTRY.length} chars to ${written}`);
console.log(ENTRY);
