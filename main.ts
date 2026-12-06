// Call the Bitcoin number — entry for make.fun bounty
// u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.
//
// One definite Bitcoin price call for 00:00 UTC on 8 December 2026,
// plus one sentence of reasoning. Written 6 December 2026 with a live
// BTC price of about $43,300 (Binance BTC/USDT, 00:49 UTC).
//
// The program writes the call to /output/entry.txt. It reads no input,
// makes no network call and needs no secret: the text is fixed below.
// The call is 278 characters with no trailing newline, inside the
// competition gate of 1 to 280 characters of UTF-8 text.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Bitcoin: $38,900 at 00:00 UTC on 8 December 2026. " +
  "The NSA's 2 December post-quantum warning keeps dormant coins moving and spot ETFs bleeding ($715.6M out on 3 December) while Strategy, $26B underwater, buys back preferred stock instead of bitcoin, so the $42,000 low gives way.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
