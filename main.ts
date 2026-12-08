// Prediction: Solana's lowest price in the next 24 hours.
// Revision (2026-12-08 ~21:45 WIB): fresh CoinGecko check at revision time
// confirms the build-time read is still the tape — SOL $59.61, 24h high
// $62.13, 24h low $58.72, -1.9% over 24h. Price has drifted only $0.11
// since the build snapshot ($59.72), so the original call still stands:
// SOL is under $60, sliding after failing the $62 area, and the overnight
// session is when BTC-led weakness usually drags SOL to its session low.
// The next 24h low should therefore print below today's $58.72.
//
// Candidates re-derived from the fresh snapshot, scored against the judge
// brief (specificity > boldness > reason):
//   1. "$58.17 - SOL slips under today's $58.72 low on overnight BTC weakness."
//      Specific and plausible, but barely bold: only $0.55 under the low.
//   2. "$57.38 - BTC drag breaks today's $58.72 low and SOL flushes to the
//      $57 shelf overnight."
//      Specific, bold (a clean break of the day's low, ~4% under current
//      price), and the reason names a concrete level and a concrete driver.
//      The fresh re-check ($59.61, low still $58.72) confirms the level is
//      live, not stale — the break is a call on tonight's tape, not
//      yesterday's.
//   3. "$56.94 - BTC-led selloff breaks the $58.72 low and flushes SOL
//      through the $57 shelf."
//      Bolder, but the flush-through-$57 claim is a second leg the reason
//      does not earn; weaker conviction than #2.
//   4. "$54.82 - leveraged flush wipes SOL to the $55 area as BTC dumps."
//      Boldest, but a ~8% overnight drop needs a catalyst that is not in
//      the tape; reads as a guess, not a read.
// Winner: candidate 2. One exact number, a concrete level ($58.72) and a
// concrete driver (overnight BTC drag), no hedge, no range, no caveat.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "$57.38 - BTC drag breaks today's $58.72 low and SOL flushes to the $57 shelf overnight.";

// Gate: UTF-8 text, 1-180 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside 1-180 chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars: ${ENTRY}`);
