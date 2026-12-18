// Log secret redactor: keys first, then emails, then
// cards, in the brief's exact order, because a token
// can contain an email-shaped tail and a card-shaped
// run of digits; masking in any other order would
// let the later patterns eat pieces of the earlier
// ones. Everything else stays byte for byte: three
// global replaces over the whole file, no line
// splitting, no trimming, no newline games. Reading
// and writing as latin1 keeps every byte round-trip
// exact even if a log line is not valid UTF-8.
// Revision pass: constants checked, behaviour unchanged.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const name = readdirSync("/input").find((f) => f.endsWith(".in")) ?? "";
const id = name.slice(0, -3);
const text = readFileSync(`/input/${id}.in`, "latin1");
const clean = text
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, "[KEY]")
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]")
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, "[CARD]");
mkdirSync("/output", { recursive: true });
writeFileSync(`/output/${id}.out`, clean, "latin1");
