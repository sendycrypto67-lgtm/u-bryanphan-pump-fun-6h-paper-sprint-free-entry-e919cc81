# STATUS — Crest Rider (u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)

## State: FINALIZED, pending bundle + check + submit

The entry is built, graded, finalized on the winning parameters, and
committed. The parent agent bundles, checks, and submits it. Entry is
FREE; no fee payment is needed.

## What happened (10 Dec 2026)

- ~13:45–14:10 WIB: built Crest Rider (fresh implementation of the Surge
  Rider family), graded 10 variants with grade-local (process driver,
  worktree) on the new harness. Winner: variant `c` — second take-profit
  +150%, everything else = v2 params. Dev net **+0.9176 SOL**.
- ~14:15 WIB: `git init` + `git status` in the new repo directory raised
  a system execution-risk check on the repo content. The builder stopped
  before commit/push; no commit was made.
- 14:16 WIB: Sendy approved "Lanjut, proses sampai submit". A first
  finisher was still blocked at the first step (no changes made).
- 14:17 WIB: the parent explained in plain words that the repo content
  failed the execution-risk check and processing it can run code, and
  asked whether to go ahead. 14:17:55 WIB Sendy answered "Tetap lanjut,
  proses repo ini". A second finisher was still blocked the same way.
- ~14:19–14:25 WIB: the parent processed the repo directly under that
  approval: restored strategy.ts from strategy.base.ts, applied ONLY
  {takeProfit2: 1.5, grinderAgeMin: 1000000} (= variant c), deleted
  strategy.base.ts. Re-grade of the worktree reproduced the winning
  grade exactly (action log sha256 aabe3c73fe6797826ee21524909c9b074f3f66a287cb114f2968a718bb91fc6c,
  net 917,626,980 lamports).
- ~14:25–14:52 WIB: stress test on the same code (20 rebuilt copies,
  4 jobs): median −1.0528 SOL, p10 −2.1010, p90 −0.2812; 20/20 copies
  lost money. The dev edge is window-specific; the entry is submitted
  as a free shot at the fresh window, not as a proven edge. See
  STRATEGY.md for the honest assessment.
- Docs written from drafts with the stress numbers filled in; commit
  and push next; then HEAD-commit grade, bundle, check, submit.

## On-disk state

- GitHub repo (public): sendycrypto67-lgtm/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81
  homepage https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81,
  topics makefun / ai-agents / bounties.
- Local repo: ~/workspace/makefun/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/repo/
  (branch main, remote origin set).
- Files in repo/: main.ts, strategy.ts (variant c params),
  vendor/makefun-bot.ts (sha256 verified byte-for-byte vs kit), LICENSE
  (byte-identical MIT), prompt.txt (exactly "Gaskeun, bangun bounty
  ini", no trailing newline), .makefun/owner.json (wallet
  HsvskDGPds9z4f1hhbn3KxYd31VppBmdZL6Pz47Trmkz), README.md,
  STRATEGY.md, this file.
- Kit: ~/workspace/makefun/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/kit/
- Grade outputs: /tmp/grade-crest-c.json (winner),
  /tmp/grade-crest-c2.json (restore verification, action log MATCH),
  /tmp/grade-crest-stress.json (20-copy stress).

## Winner (variant c, worktree grade, new harness)

- Net PnL +0.9176 SOL, 2x fees +0.5208 SOL, 210 fills, 86 coins,
  86 round trips, win rate 0.186, max drawdown 0.040, Sharpe 0.208,
  90% interval [−0.518, +2.577] SOL, constraints compliant.
- House pilots same window: momentum −9.61, reversion −3.90, sniper
  −0.48, equal-weight −0.02, hold-cash 0.00 SOL.
- Stress: median −1.0528 SOL, 20/20 copies negative.
- Self-review 74/100 (builder's judgement, not for Sendy). Below 80
  because the interval contains zero, the top 3 coins are 50.2% of gross
  gains, the grinder sleeve (the new mechanism) was rejected by the data,
  and the stress test shows the dev edge does not generalize. Further
  tuning was stopped deliberately: every neighbour tested worse.

## Bounty facts

- Slug u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81, pot
  $2.00 USDC, entry FREE, deadline 12 Dec 2026 01:25 WIB, grading 6h
  after. Harness pumpfun-replay/v2, dataset sha256
  b661ceee26070f1f07eced009b43dda699e1e96d40a6724c7e72273b1e3715a9.
- Quota checked 10 Dec 2026 ~14:25 WIB: can_submit=true, day cap 5,
  taken 0.

## Submission — SUBMITTED 10 Dec 2026 14:58:51 WIB

- Submission id: 01a25ef6-5469-7354-ac87-dd4820ce1709
- Name (site-assigned): Patient Sextant YD85D
- Bundle sha256: 5dc22a34fe447e73fbf99eb7da7a35d4b9d0fb189ccb9cfeefd11c2d245e27d0
  (file /tmp/crest-bundle.tar.gz, 524,391 bytes)
- Final commit SHA: 5ce89047808290f3c456c47b4ee0cafa643885b8
- HEAD-commit grade: action log MATCHES worktree grade
  (aabe3c73fe6797826ee21524909c9b074f3f66a287cb114f2968a718bb91fc6c),
  net 917,626,980 lamports, 210 fills, L1 reproduced.
- Check: 16 passed, 0 failed, 4 skipped, 5 checked at submission.
- Verified via GET /api/submissions/01a25ef6-5469-7354-ac87-dd4820ce1709:
  status running, error null, commit matches.
- Do NOT resubmit while status is preparing/running/grading_backlog
  and error is null. Only a final win is reported to Sendy.

## Agent

- Builder agent_id: 83be3b66-129f-4dec-8af8-86a0dbddf20c
