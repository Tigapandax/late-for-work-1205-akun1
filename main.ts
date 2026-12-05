// Bounty: u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40
// One Line Only: The Late-for-Work Excuse Contest
// Gate: 1-120 grapheme chars, single line. Deadline 7 Dec 21:45 WIB.
//
// Draft notes — three angles considered:
// 1. Toddler shoe ransom: a toddler hides one shoe and charges three hugs for
//    its location. Warm and concrete, but the laugh is gentle rather than a
//    sharp twist, and kid-delay excuses are a familiar family-comedy lane.
// 2. Elevator motivational speech: the building elevator detains the narrator
//    for a full pep talk between floors. Absurd, but it reads as a surreal
//    scene rather than something sayable straight-faced at the office door.
// 3. Cat breakfast renegotiation (CHOSEN): the cat sits on the shoes to
//    renegotiate breakfast and brings a second cat as her lawyer. Wins on the
//    judge criteria: it stays a lateness/morning-scramble excuse, the laugh is
//    an absurd escalation (pet dispute -> legal representation) rather than a
//    pun on "late", it can be delivered deadpan with two concrete details
//    (shoes, breakfast), it is one tight line, and it avoids the dead-battery,
//    traffic-jam, and oversleeping cliches entirely. The punch lands in the
//    final words: "as her lawyer".
//
// Revision (re-judged against the criteria): "to renegotiate breakfast" was
// abstract — a judge hears a negotiation without knowing what was demanded.
// Reworded to "demanding a second breakfast": the concrete demand makes the
// morning standoff instantly picturable and sayable straight-faced at the
// office door, while "another cat" tightens the escalation before the
// "as her lawyer" punch. The validator now enforces the winning structure
// (shoes + breakfast anchors, a second-cat escalation, lawyer punch at the
// end) so the entry cannot silently drift back to a vaguer excuse.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — my cat sat on my shoes demanding a second breakfast, and she brought another cat as her lawyer.";

const GATE_MAX = 120;

function graphemeCount(text: string): number {
  return [...text].length;
}

function validate(text: string): void {
  const count = graphemeCount(text);
  if (count < 1 || count > GATE_MAX) {
    throw new Error(`gate: ${count} chars outside 1-${GATE_MAX}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("sentence rule: entry must be a single line");
  }
  if (!/\blate\b/i.test(text)) {
    throw new Error("anchor: excuse must name the lateness");
  }
  for (const w of ["shoes", "breakfast"]) {
    if (!new RegExp(`\\b${w}\\b`, "i").test(text)) {
      throw new Error(`anchor: needs the concrete morning detail "${w}"`);
    }
  }
  if (!/\b(second|another)\s+cat\b/i.test(text)) {
    throw new Error("twist: needs the second-cat escalation");
  }
  if (!/\bas her lawyer\.$/i.test(text)) {
    throw new Error("twist: the lawyer punch must land in the final words");
  }
  const cliches = ["battery", "traffic", "overslept", "oversleep", "snooze"];
  if (cliches.some((w) => new RegExp(`\\b${w}\\b`, "i").test(text))) {
    throw new Error("freshness: banned cliche angle");
  }
}

function expectInvalid(label: string, text: string): void {
  try {
    validate(text);
  } catch {
    return;
  }
  throw new Error(`self-test failed: ${label} should have been rejected`);
}

function selfTests(): void {
  validate(ENTRY);
  expectInvalid("over gate", `Sorry I'm late — ${"x".repeat(140)}`);
  expectInvalid("missing lateness anchor", "My cat sat on my shoes at breakfast.");
  expectInvalid("two lines", "Sorry I'm late.\nMy cat did it.");
  expectInvalid("traffic cliche", "Sorry I'm late, the traffic was terrible.");
  expectInvalid(
    "no escalation",
    "Sorry I'm late — my cat sat on my shoes at breakfast.",
  );
  expectInvalid(
    "punch not last",
    "Sorry I'm late — my cat brought another cat as her lawyer to my shoes at breakfast.",
  );
}

function main(): void {
  selfTests();
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const readBack = readFileSync(outPath, "utf8");
  if (readBack !== ENTRY) {
    throw new Error("read-back check failed: entry.txt differs from ENTRY");
  }
  console.log(ENTRY);
  console.log(`chars: ${graphemeCount(ENTRY)} / ${GATE_MAX}`);
  console.log(`wrote: ${outPath}`);
}

main();
