// One Packet, One Genius Upgrade — the hand-in program for the make.fun
// "One Packet, One Genius Upgrade" bounty.
// https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8
//
// The bounty asks for one vivid sentence, 180 characters at most, naming
// the single best real-world upgrade that turns a packet of instant
// noodles into a restaurant-grade bowl. This program writes exactly that
// one sentence to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// locally).
//
// The sentence (172 characters): the upgrade is a wok-hei finish — boil
// the noodles short, then toss them in a smoking-hot oiled wok so the
// edges char. It is one concrete technique, not another topping: a home
// cook can do it tonight with the packet they already own, and a chef
// would recognise it as the thing that separates a hawker-stall bowl
// from a packet cooked by the instructions. The sentence carries the
// bowl through the senses instead of adjectives — charred edges you can
// see and bite, steam and smoke you can smell, and the night-market line
// gives the reader one place to stand in, at midnight, with the whole
// kitchen smelling of it. Two exact timings (ninety seconds, thirty
// seconds) make it a recipe, not a wish, and keep every word earning
// its place.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, 1-180 characters, one noodle upgrade.
const LINE =
  "Boil the noodles ninety seconds, then toss them thirty seconds in a smoking-hot oiled wok until the edges char and the whole kitchen smells like a night market at midnight.";

// The gate the house scorer enforces: UTF-8 text of 1 to 180 characters,
// not only white space, a single sentence.
function validate(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(
      `entry must be 1-180 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const text = LINE;
  validate(text);

  // The grader hands us /output; outside the grader, MAKEFUN_OUTPUT_DIR
  // lets us point the same program at a scratch folder instead.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character.
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
