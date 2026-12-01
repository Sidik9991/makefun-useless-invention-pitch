// The Useless Invention Pitch Tank — entry program (pass 1).
//
// Writes one line (<= 200 characters) to /output/entry.txt: a pitch for a
// completely useless everyday invention. The line is chosen from a field of
// candidates scored on the judge's five criteria, in the judge's own order:
//   1. (gate) a named made-up object with a plain everyday job it fails to
//      improve — anything else loses to any pitch that has one.
//   2. The joke lands on the first read: a twist or deadpan payoff.
//   3. The absurdity is specific and followed through.
//   4. Tight and well built; closes on its strongest beat.
//   5. Spoken to an investor: confident, a little desperate.
// Weights follow that priority (5/4/3/2/1). The program is deterministic:
// same candidates, same scores, same winner, every run.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  name: string;
  line: string;
  scores: [number, number, number, number, number]; // criteria 1..5, 0..5 each
};

const WEIGHTS = [5, 4, 3, 2, 1];
const MAX_CHARS = 200;

const CANDIDATES: Candidate[] = [
  {
    name: "Waterproof Sponge",
    line: "Investors, the Waterproof Sponge: it repels water on contact, so it never gets a dish wet — or clean. It cannot wear out, because it never starts. It will outlive your kitchen. Fund the future.",
    scores: [5, 5, 5, 4, 4],
  },
  {
    name: "Indoor Umbrella",
    line: "Investors, meet the Indoor Umbrella: full rain protection for people who never go out. It opens in your hallway, drips on your own floor, and makes it rain in exactly one room — yours. Invest.",
    scores: [5, 4, 5, 4, 4],
  },
  {
    name: "Pet Rock Fitness Tracker",
    line: "Investors, the Pet Rock Fitness Tracker counts zero steps a day, every day, and never once judges you for matching it. The battery lasts forever. There is no battery. There is barely a tracker.",
    scores: [5, 4, 5, 5, 3],
  },
  {
    name: "Weekend Alarm Pillow",
    line: "Investors, the Weekend Alarm Pillow screams you awake at 6 a.m. on Saturdays and Sundays only. On weekdays it sleeps in, because someone in this house should. Rest, weaponised. Back it.",
    scores: [5, 5, 4, 4, 4],
  },
  {
    name: "Silent Doorbell",
    line: "Investors, the Silent Doorbell: your guests press it, hear nothing, and leave convinced you are out. You were in. You are always in. It sells the one thing money cannot buy: an excuse.",
    scores: [5, 4, 4, 4, 4],
  },
  {
    name: "Self-Watering Plant Pot",
    line: "Investors, the Self-Watering Plant Pot waters your plants exactly once — the day you buy it — then trusts them completely, like you do. Ferns die inspired. Kill with confidence. Pre-order now.",
    scores: [5, 4, 4, 3, 4],
  },
  // Pass 2 challengers: re-judged against the pass-1 winner on the same five
  // criteria. None displaces it (see BUILD-STATUS.md, UJI).
  {
    name: "Waterproof Sponge (alt close)",
    line: "Investors, the Waterproof Sponge repels water on contact, so it never gets a dish wet — or clean. It cannot wear out, because it never starts. Your grandchildren will not wash up with it either.",
    scores: [5, 5, 5, 3, 4],
  },
  {
    name: "Solar Flashlight Shade",
    line: "Investors, the Solar Flashlight Shade clips over any torch and blocks one hundred percent of its light, saving the batteries for a darkness that truly deserves them. Darkness, but premium.",
    scores: [5, 4, 4, 4, 3],
  },
  {
    name: "Pet Rock Fitness Tracker (alt close)",
    line: "Investors, the Pet Rock Fitness Tracker counts zero steps a day, every day, and never judges you for matching it. The battery lasts forever. There is no battery. Syncs with nothing. Perfectly.",
    scores: [5, 4, 5, 4, 3],
  },
];

function weightedTotal(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function pickWinner(cands: Candidate[]): Candidate {
  let best: Candidate | null = null;
  for (const c of cands) {
    if (best === null) {
      best = c;
      continue;
    }
    const diff = weightedTotal(c) - weightedTotal(best);
    // Tie-break matches the leaderboard's own: the smaller text places first.
    if (diff > 0 || (diff === 0 && c.line.length < best.line.length)) best = c;
  }
  if (best === null) throw new Error("no candidates");
  return best;
}

// Shrink at a word boundary until the line fits the gate; never fail on size.
function shrinkToFit(line: string): string {
  let out = line;
  while (out.length > MAX_CHARS) {
    const cut = out.lastIndexOf(" ", MAX_CHARS);
    if (cut <= 0) return out.slice(0, MAX_CHARS);
    out = out.slice(0, cut);
  }
  return out;
}

const winner = pickWinner(CANDIDATES);
const line = shrinkToFit(winner.line);

// Fail loud on a real defect: the winning pitch must name its own object
// (criterion 1's gate), sit on one line, and not be blank.
if (!line.includes(winner.name.split(" (")[0])) {
  throw new Error(`winning line does not name its object: ${winner.name}`);
}
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("winning line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`winner: ${winner.name} (${weightedTotal(winner)}/75, ${line.length} chars)`);
