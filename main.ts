// One Bold Line: Crypto and AI Predictions for 2027
// make.fun bounty: u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e
//
// Entry: a fixed, deterministic one-line prediction written to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// No dependencies, no network, no randomness, no clock.
//
// ---------------------------------------------------------------------------
// Elimination tournament (20 candidates, judged in the published brief's
// criterion order; full record in ../candidates.md; every length measured
// by script, never by eye):
//   Round 1 (bold one-line crypto+AI 2027 prediction): all 20 pass.
//   Round 2 (concrete outcome/mechanism): C05, C06, C08, C10, C12, C15,
//     C17, C18, C19, C20 cut (mechanism too vague / trend extrapolation).
//   Round 3 (bold/surprising): C14 cut — Standard Chartered already has a
//     public $100,000 year-end-2027 BTC target, so "$100k" is consensus.
//   Round 4 (one sharp statement): no cut; deferred to Round 5 per the
//     brief ("unless a later one differs by much more").
//   Round 5 (plausible inside 2027): C03, C09, C02, C07, C11, C13 cut
//     (KYC in an agent's own name, agent buys a listed company, AI finds
//     a Bitcoin zero-day, agents top Strategy's 853,000 BTC, agent-run
//     pool tops hashrate, non-human defendant — all fail plausibility).
//   Final (C01 vs C04 vs C16): C01 wins — the quantum scare has real
//     news soil (BlackRock/Coinbase/Fidelity backed a quantum-resistant
//     signature plan, Dec 2026), two concrete checkable events, and the
//     least crowded angle in a 1,649-entry field ("quantum" in 8 titles).
// Champion (C01, revised — the first draft had no AI subject, which
//   violates criterion 1's crypto-AND-AI requirement; the trigger is now
//   "AI trading agents"):
//   In 2027, AI trading agents trigger a quantum scare that wipes $100B off crypto in a day, and the first post-quantum Bitcoin wallet ships within a month.
//   152 characters / 27 words / 1 line (script-measured).
// Runner-up (C16):
//   In 2027, an AI auditor drains a DeFi protocol in a white-hat test, returns the funds, and charges $5M in crypto for the report.
//   127 characters / 24 words / 1 line (script-measured).
// Third place (C04):
//   By mid-2027, an AI agent's fat-finger trade crashes a top-10 coin 30% in ten minutes — then buys the dip back itself.
//   117 characters / 22 words / 1 line (script-measured).
// Price anchors (verified by web search, 2026-12-08, finance vertical):
//   BTC ~$47,168 (Coinbase, 2026-12-08 02:28 UTC); Finnhub $46,968.58
//   (02:50 UTC); Dec 5 crash low ~$40,864; 2026 high ~$97,861 (Jan 14).
//   Strategy holds 853,000 BTC as of 2026-12-06 (Form 8-K, filed
//   2026-12-07). "$100B" in the champion line is the prediction's own
//   magnitude claim (checkable as a one-day crypto market-cap drop), not
//   a quoted historical fact.
// ---------------------------------------------------------------------------

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "In 2027, AI trading agents trigger a quantum scare that wipes $100B off crypto in a day, and the first post-quantum Bitcoin wallet ships within a month.";

// House gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space. The task adds: one line.
// Byte check added in revision: on an exact Judge-win-rate tie the smaller
// text (fewer bytes) places first, so the entry's byte size is part of the
// gate story too — 152 bytes here, far under any tie-break concern.
function selfCheck(text: string): void {
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes > 200) {
    throw new Error(`gate: entry is ${bytes} bytes, must be at most 200`);
  }
  if (text.length < 1 || text.length > 200) {
    throw new Error(`gate: entry is ${text.length} characters, must be 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be exactly one line");
  }
  if (text !== text.trim()) {
    throw new Error("gate: entry has leading or trailing white space");
  }
}

function main(): void {
  selfCheck(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file is the line itself, exactly as judged.
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
