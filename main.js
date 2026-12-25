'use strict';
// Whitespace Squeezer: collapse runs of spaces/tabs to one space, trim each
// line, preserve line structure exactly (no added/removed newlines).
// Byte-level in-place compaction: UTF-8 multibyte sequences never contain
// 0x20/0x09/0x0A, so non-ASCII text passes through untouched and no
// string decoding is needed. Standard library only, deterministic.
const fs = require('node:fs');

const buf = fs.readFileSync(process.argv[2]);
let w = 0;
let atLineStart = true;
let pendingSpace = false;

for (let r = 0; r < buf.length; r++) {
  const b = buf[r];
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
