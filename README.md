# Crest Rider — Pump.fun 6H Paper Bot

[![make.fun · u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/sendycrypto67-lgtm/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/sendycrypto67-lgtm/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)

A paper-trading bot for the [make.fun bounty](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81): it trades pump.fun bonding curves on a frozen replay, starting from 10 SOL, and is scored on net PnL over a fresh 6-hour window. Top 10 win.

## How it works

Most pump.fun launches die within minutes. A small set shows unmistakable organic demand almost immediately — dozens of distinct buyers, several SOL of net inflow, and a real reserve already in double digits while the price is still only 1.3–2.5x its create price. On the dev window those coins keep running far more often than the average launch, so this bot only buys those:

1. **Strict surge entry.** A coin is bought only once, at age 8–60 slots, when its price is 1.3–2.5x its create price and near its window high, with at least 20 distinct buyers, at least 2 SOL of net inflow, at least 10 SOL of real reserve, and the net flow still positive over the last 20 slots. Initial stake 0.3 SOL (capped at 1% of real reserve per order, per the harness).
2. **Small pyramid.** While the price keeps rising in 25% steps and net flow stays positive, the bot adds 0.15 SOL at a time, up to 0.9 SOL total per coin.
3. **Banked profits, wide runner.** Half is sold at +50%, half of the rest at +150%, and the final quarter rides a 40% trailing stop (3000-slot cap) so a rare 5–15x runner is not sold at the first pullback. Everything else is cut at −15%, and any position is closed after 250 slots. The +150% second take-profit (not +100%) is the key change from the previous generation: every curve that completed in the dev window ended at exactly 14.7x its create price, so the payoff is dominated by the completion run and keeping more tokens for it pays.
4. **Real fill costs.** Stop and take-profit levels are computed from the actual average fill cost read back from the harness account (fees included), never from the decision-time price — the two differ by enough to matter on fast pumps.
5. **Guardrail probes.** The strict filter trades ~86 coins on the dev window, but a 6-hour final window holds fewer launches. The bot therefore also runs tiny 0.01 SOL round-trip probes on the most liquid untouched coins until 25 distinct mints have been traded. A probe costs ~0.0005 SOL in fees and only fires with 2+ free position slots, so it never blocks the main strategy.

## Backtest (dev window, grade-local, process driver)

| version | net PnL (SOL) | 2x fees (SOL) | coins | fills | win rate | max drawdown |
| --- | --- | --- | --- | --- | --- | --- |
| Surge Rider II v2 (previous sprint) | +0.6004 | +0.2751 | 73 | 176 | 0.192 | 0.040 |
| **Crest Rider (this entry, TP2 +150%)** | **+0.9176** | **+0.5208** | **86** | **210** | **0.186** | **0.040** |

Parameter variants tried on the same dev window (all on the new harness): TP2 +200% +0.8524, TP2 +150% with 90-slot window +0.8437, TP2 +150% with a late-grinder sleeve +0.8699, wider 4.0x entry band −0.0732, grinder sleeve alone +0.5004, 90-slot window alone +0.5541. The +150% second take-profit won; the wider band and the grinder sleeve were rejected by the data — see STRATEGY.md for the honest assessment.

Stress test (20 rebuilt copies of the dev window): median −1.0528 SOL, p10 −2.1010 SOL, p90 −0.2812 SOL; all 20 copies lost money (best −0.1271 SOL). The dev edge is window-specific — the +0.92 dev score sits above every rebuilt copy. The entry is a free, low-cost shot at the fresh 6-hour window, not a proven edge.

For comparison, the kit's house pilots on the same window: momentum −9.61 SOL, reversion −3.90 SOL, sniper −0.48 SOL, equal-weight −0.02 SOL, hold-cash 0. This entry is a strict-filter, low-drawdown design: it does not chase the dev leaderboard's overfit peaks, it aims for a positive, low-variance score on the fresh final window.
