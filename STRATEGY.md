# Crest Rider — strategy notes

## Thesis

The dev window was read before any code was written, and one fact drives
the design: **every one of the 35 curves that completed in this window
ended at exactly 14.7x its create price, with 85 SOL of real reserve.**
Completion has a mechanical terminal value. The money in this game is in
riding the curves that complete, and the exit ladder should keep as much
exposure as possible for that run.

The previous generation (Surge Rider II) already had the right entry
filter — strict organic demand: 20+ distinct buyers, 2+ SOL net inflow,
10+ SOL real reserve, price 1.3–2.5x create, near the window high, flow
still positive — but it sold three quarters of every position by +100%,
leaving only 25% for the completion run. This entry keeps the filter and
moves the second take-profit to **+150%**. That single change, tested in
isolation, moved dev net from +0.6004 to **+0.9176 SOL**.

## What the data showed

- 1,222 coins in the window. 644 never exceeded 1.3x. 371 peaked 1.3–2.5x,
  127 peaked 2.5–5x, 34 peaked 5–10x, 46 peaked 10–50x, none above 50x.
- Only 9 of the 46 coins that peaked at 10x or more ever sat inside the
  1.3–2.5x band during their first 60 slots; 14 of 46 were inside a wider
  1.3–4x band. The big winners were mostly already hot (2.7–3.4x in their
  first few slots) and ground steadily upward to completion over hundreds
  of slots. That suggested widening the band — and the test said no (below).
- Only 20% of the 10x+ coins ever had their creator sell, against 57–66%
  for every other bucket. Two of the top completers did have early creator
  sells, so it is a weak signal, not a veto. (Untested as a veto on the
  final base: variant `l` was planned but not run.)
- Median outcome after a surge-filter entry: 1.27x; 19% reached 2x after
  entry, 3.8% reached 5x. The filter finds upside, but the median is
  modest — the strategy lives or dies on the tail.

## Variants tried (grade-local, process driver, new harness, dev window)

| variant | change vs v2 | net PnL (SOL) | 2x fees |
| --- | --- | --- | --- |
| v0 | fresh rewrite, v2 params (sanity check) | +0.6004 | +0.2751 |
| a | entry band widened to 4.0x | −0.0732 | −0.3758 |
| b | entry window to 90 slots | +0.5541 | +0.2011 |
| **c** | **second take-profit +100% → +150%** | **+0.9176** | **+0.5208** |
| d | v0 + late-grinder sleeve | +0.5004 | +0.2415 |
| e | d + TP2 +150% | +0.8699 | +0.4670 |
| f | second take-profit +200% | +0.8524 | +0.4573 |
| g | TP2 +150% + 90-slot window | +0.8437 | +0.4171 |
| v1 | band 4.0x + 90 slots + TP2 +150% | −0.0669 | −0.3904 |
| v2 | v1 + grinder sleeve | +0.1593 | −0.1928 |

Rejected with evidence:

- **Wider entry band (a, v1).** The 2.5–4x entries catch one completer
  (+0.67 SOL) but also catch gap-downs: single-fill losses of −0.20,
  −0.18, −0.17 SOL where the price dumped 60%+ between batches and the
  −15% stop could not protect. Net effect −0.67 SOL vs the tight band.
- **Late-grinder sleeve (d, e, v2).** A second sleeve for curves past 60
  slots with 30+ SOL real reserve on the completion trajectory. It added
  one good catch (+0.21 SOL) but cost more in slot contention and losing
  entries than it earned. On the tight base it loses −0.10 SOL; it only
  looks good against the already-broken wide band.
- **TP2 +200% (f).** Overshoots: winners retrace before the higher leg
  and the trail gives back more than the extra leg earns.
- **90-slot window (b, g).** Roughly neutral to slightly negative.

Not run: TP1 selling 25% instead of 50% (variant `i`, killed mid-grade),
creator-sell veto 20 slots (variant `l`), strict grinder (variant `m`).
The neighbourhood around the winner is all worse, which is evidence the
entry is at a dev local optimum and further tuning would be overfitting.

## Final parameters

Surge entry: age 8–60 slots, price 1.3–2.5x, ≥20 buyers, ≥2 SOL net,
≥10 SOL real, recent 20-slot flow > 0, near high ≥ 0.9. Stake 0.3 SOL,
max 0.9, adds 0.15 on +25% steps with positive flow. Exits: stop −15%,
TP1 +50% sell half, TP2 +150% sell half of the rest, trail 32% after
TP1, runner trail 40% after TP2, max hold 250 slots (runner 3000).
Guardrail probes: 0.01 SOL, target 25 mints, gap 300 slots. Max 5 open
positions, enforced per batch (positions opened this batch count against
the cap). Stops/TPs from the real average fill cost read back from the
harness account, never the decision-time price. Fully deterministic.

The late-grinder sleeve code is still in strategy.ts but disabled:
`grinderAgeMin` is set to 1000000, so no curve can ever reach it. It is
kept, rather than deleted, so the tested variants stay reproducible from
this file. The submitted entry is the surge sleeve plus guardrail probes
only.

## Final numbers (dev window, worktree grade)

- Net PnL **+0.9176 SOL** (917,626,980 lamports), return +0.0918
- 2x fees: **+0.5208 SOL** — the edge survives doubled fees
- 210 fills, 86 coins, 86 round trips, win rate 0.186, max drawdown
  0.040, Sharpe 0.208, Sortino 0.684
- 90% bootstrap interval (1000 resamples): **[−0.518, +2.577] SOL**
- Constraints: compliant (86 mints ≥ 20, drawdown 0.040 ≤ 0.50)
- House pilots on the same window: momentum −9.61, reversion −3.90,
  sniper −0.48, equal-weight −0.02, hold-cash 0.00 SOL

Stress test (20 rebuilt copies of the dev window, same code, process
driver): median **−1.0528 SOL**, p10 −2.1010 SOL, p90 −0.2812 SOL;
20/20 copies lost money, best copy −0.1271 SOL. The grader's warnings:
the dev score is above 90% of the rebuilt copies, and half or more of
them lost money. The dev edge does not generalize to reshuffled windows
— the entry depends on the dev window's own coins. The worktree grade's
action log (aabe3c73fe6797826ee21524909c9b074f3f66a287cb114f2968a718bb91fc6c)
was reproduced exactly after restoring the winning parameters, and the
HEAD-commit grade is recorded in STATUS.md.

## Three real weaknesses

1. **Still concentrated.** The top 3 coins are 50.2% of gross gains;
   without them dev net is −0.44 SOL. Better than v2 (59.9%), but the
   entry still depends on catching the tail.
2. **The 90% interval contains zero.** [−0.52, +2.58] SOL. The dev edge
   is real on average but a fresh 6-hour window could plausibly land
   negative; the stress test confirms it: 20/20 rebuilt copies lost
   money.
3. **The structural innovation did not survive.** The grinder sleeve —
   the genuinely new mechanism — was tested twice and rejected. The final
   entry is structurally the previous generation with one exit parameter
   changed (+150% TP2). The improvement is evidence-backed, but it is a
   parameter change, and it was selected on this exact dev window, so
   some of the +0.32 SOL gain over v2 is likely dev overfitting.

## Self-review

74/100 (builder's own judgement, not for Sendy). The dev numbers are
strong — best of 10 variants, beats every house pilot, survives doubled
fees, low drawdown — but the score stays below 80 because the 90%
interval contains zero, the gain is concentrated in 3 coins, the new
mechanism failed, and the stress test (20/20 copies negative) shows the
dev edge does not generalize. Further parameter tuning was stopped
deliberately: every neighbour of the winner tested worse, so more tuning
would be dev overfitting, not improvement.
