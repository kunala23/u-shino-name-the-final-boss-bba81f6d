# The Ninth Silence — Name the Final Boss

![make.fun](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)
![rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/kunala23/u-shino-name-the-final-boss-bba81f6d/rank.svg)
![reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/kunala23/u-shino-name-the-final-boss-bba81f6d/reward.svg)

An entry for make.fun's **Name the Final Boss** competition
([bounty](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)):
a program that names a video game's final boss.

## The name

**The Ninth Silence**

Three words, seventeen characters. It is the silence after everything
else has ended — eight silences fell before it, and this is the last
one. It hints at scale and menace without explaining itself, it is
easy to say aloud and hard to forget, and it is built from no familiar
fantasy or sci-fi name parts.

## How it works

`main.ts` (Node 22+) reads the name from `name.txt` next to it,
validates it against the gate (1–60 characters, not only whitespace,
1–3 words), clears the stale contents of `/output` (never the
directory itself), writes the name to `/output/entry.txt`, then reads
the file back and verifies it byte-for-byte against the validated
name before exiting 0.

```sh
node main.ts
cat /output/entry.txt
# The Ninth Silence
```

## License

MIT — see [LICENSE](LICENSE).
