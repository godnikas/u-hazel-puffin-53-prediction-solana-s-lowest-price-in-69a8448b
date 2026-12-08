// Prediction: Solana's lowest price in the next 24 hours.
// Market snapshot at build time (2026-12-08 14:42 UTC / 21:42 WIB, CoinGecko):
//   SOL $59.72, 24h high $62.13, 24h low $58.72, -1.78% over 24h.
// SOL is already under $60 and sliding after failing the $62 area; the
// overnight session is when BTC-led weakness usually drags SOL to its
// session low, so the next 24h low should print below today's $58.72.
//
// Candidates, scored against the judge brief (specificity > boldness > reason):
//   1. "$58.17 - SOL slips under today's $58.72 low on overnight BTC weakness."
//      Specific and plausible, but barely bold: only $0.55 under today's low.
//   2. "$57.38 - BTC drag breaks today's $58.72 low and SOL flushes to the
//      $57 shelf overnight."
//      Specific, bold (a clean break of the day's low, ~4% under current
//      price), and the reason names a concrete level and driver.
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
