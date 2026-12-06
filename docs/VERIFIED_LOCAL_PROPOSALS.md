# Keeping stale local suggestions out of NOW

An assistant can suggest a next step. Choosing what belongs in NOW is a separate owner action. The native EFFORT release candidate records the source revision each assistant reply saw. When the owner taps Promote, the app checks the current thread, revision, author, and displayed proposal in the same SQLite write transaction. A newer owner reply invalidates the older proposal's promotion. The old reply stays readable, and any previously chosen commitment stays in place.

The candidate applies the check to regular replies, Distill, and Deep Review. Local code drafts have their own review flow and cannot create NOW commitments. The candidate also includes approval cards and reports the model identified by the self-hosted service rather than guessing from a picker label.

| Evidence | Observed result |
| --- | --- |
| Native app test suite | 57 suites, 542 tests passed |
| Related backend test suite | 155 tests passed |
| Deliberate changes to the promotion checks | All eight caught |
| Synthetic cache replay | Four of four revisions handled correctly in each cache mode. Median 15.85 s without retained cache and 10.30 s with it |
| Synthetic local planning | Shorter formats and streamed replies still made errors about intent and feasibility |

The eight mutations cover a missing freshness check, an ignored nested owner reply, an omitted request snapshot, changed displayed text, a proposal from another thread, an owner reply mislabeled as assistant content, an unapproved Distill class, and a write outside the checking transaction.

The Lean prototype verifies its own authorization and state-transition rules under explicit assumptions. The native tests establish the transaction behavior separately. Device acceptance remains pending. This document describes the native release candidate and does not change the browser demo's revision-proposal behavior.

[Lean proof and synthetic cache replay](https://github.com/stevenammer/routing-model-surgery/blob/4b2109773e9fbf0bb9993d09b742a7c85374e57d/results/verified-now/README.md) · [Decision readout and evidence-veto tests](https://github.com/stevenammer/routing-model-surgery/blob/b7e3a319ad221192a8db95cd4d8c514529a331ac/results/decision-readout/README.md) · [Local streaming and checked facts](https://github.com/stevenammer/routing-model-surgery/blob/0cd1b512505992b45488af2fa7035c9c6e33666f/results/local-assistant-stream/README.md)
