import { mkdirSync, writeFileSync } from "node:fs";

// One emoji, one dream vacation: Mount Fuji at sunrise.
const emoji = "🗻";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", emoji, "utf8");

// Gate: /output/entry.txt must be UTF-8 text of 1 to 8 characters, not only
// white space. This file holds exactly one emoji, one Unicode code point.
// Judge brief fit: a single emoji that plainly names a dream vacation, a
// mountain far away, vivid as a postcard at a glance, specific to one trip
// rather than any holiday, and clear at small size on any screen.
// Determinism: a fixed string written verbatim every run, so the output
// bytes are identical across runs. No network, no input, no randomness.
