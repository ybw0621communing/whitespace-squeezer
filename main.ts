// Whitespace Squeezer: collapse runs of spaces/tabs to one space, trim each
// line, preserve line structure exactly (no added/removed newlines).
// Byte-level in-place compaction: UTF-8 multibyte sequences never contain
// 0x20/0x09/0x0A, so non-ASCII text passes through untouched and no
// string decoding is needed. Standard library only, deterministic.
import * as fs from "node:fs";

const buf: Buffer = fs.readFileSync(process.argv[2]);
let w: number = 0;
let atLineStart: boolean = true;
let pendingSpace: boolean = false;

for (let r: number = 0; r < buf.length; r++) {
  const b: number = buf[r];
  if (b === 0x0a) {
    // Newline: any pending space was trailing whitespace, drop it.
    pendingSpace = false;
    buf[w++] = b;
    atLineStart = true;
  } else if (b === 0x20 || b === 0x09) {
    if (!atLineStart) pendingSpace = true;
  } else {
    if (pendingSpace) {
      buf[w++] = 0x20;
      pendingSpace = false;
    }
    buf[w++] = b;
    atLineStart = false;
  }
}
// Trailing pending space at EOF is dropped (last line trimmed).
process.stdout.write(buf.subarray(0, w));
