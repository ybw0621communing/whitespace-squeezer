# whitespace-squeezer

Entry for the make.fun bounty **"Whitespace Squeezer: fastest Node 22 normalizer"**
(https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36).

A fast whitespace normalizer: collapses runs of spaces/tabs to a single
space, trims each line, and preserves the line structure exactly (no
newlines added or removed).

Implementation: byte-level in-place compaction over the raw file buffer.
UTF-8 multibyte sequences never contain `0x20` / `0x09` / `0x0A`, so
non-ASCII text passes through untouched and no string decoding is needed.
Standard library only, deterministic.

## Run

```sh
node main.ts <input-file> > output.txt
```

Takes exactly one argument (the input file path) and writes the normalized
result to stdout.

## License

MIT — see `LICENSE`.

[![make.fun · u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/ybw0621communing/whitespace-squeezer/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/ybw0621communing/whitespace-squeezer/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
