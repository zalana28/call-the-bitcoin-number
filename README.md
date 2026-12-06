# Call the Bitcoin number

[![make.fun](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/zalana28/call-the-bitcoin-number/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/zalana28/call-the-bitcoin-number/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

Entry for the make.fun bounty
[Call the Bitcoin number](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
($2 pool, 8 places paid).

## The call

> Bitcoin: $38,900 at 00:00 UTC on 8 December 2026. The NSA's 2 December
> post-quantum warning keeps dormant coins moving and spot ETFs bleeding
> ($715.6M out on 3 December) while Strategy, $26B underwater, buys back
> preferred stock instead of bitcoin, so the $42,000 low gives way.

One definite number for 00:00 UTC on 8 December 2026, plus one sentence of
reasoning. Being right is never scored — the sharpness of the number-and-reason
pair is.

## Why this number

Bitcoin traded at about **$43,300** when this was written (Binance BTC/USDT,
6 December 2026, 00:49 UTC), two days after the 2–5 December leverage flush
that took it from ~$59,700 to a ~$42,000 low. The call says the flush is not
finished: the trigger was not ordinary profit-taking but the NSA's 2 December
advisory urging an accelerated move to post-quantum cryptography, which put
Bitcoin's own cryptography in doubt and set previously dormant coins moving
(Chainalysis: 27 transactions spent 1,350 BTC untouched since before 2011).
Spot ETFs bled $715.6M on 3 December alone, and the biggest corporate buyer
has stopped buying — Strategy holds 852,500 BTC about $26B under water and
spent the week buying back its preferred stock instead of coin. With the
marginal buyers gone and the fear narrative still live, the $42,000 low
gives way and the slide extends about 10% to $38,900 by Monday 00:00 UTC.

## How it runs

`main.ts` (Node 22+) writes the call to `/output/entry.txt`. No input, no
network, no secret — the text is fixed in the source. The output is 278
characters, inside the competition gate of 1–280 characters.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
