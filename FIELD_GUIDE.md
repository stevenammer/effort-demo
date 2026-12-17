# E.F.F.O.R.T.: a field guide

*Updated December 17, 2026. Written with AI help, in my voice, from my newsletters and the files in this repo. This covers the public browser walkthrough and its shared core, not my private phone app.*

## The short version

E.F.F.O.R.T. stands for Executive Function For Organizing Random Thoughts. It's my app for people whose thoughts show up faster than they can sort them. People like me.

It makes two promises. Your original thought never gets lost or rewritten. And nothing turns into a task unless you pick it. [Try the walkthrough](https://stevenammer.github.io/effort-demo/). It runs in your browser with made-up data. No account, no server, no API key.

## Why I built it

Most productivity apps see half a sentence, decide it's a project, make it a task, and then nag you about it. That's not help. That's a hostile takeover with nice fonts.

My brain doesn't need more tasks. It needs a safe place to dump a thought, a way to find it again, and one next step I chose on purpose. So that's what I built.

## How it works

- **Save first.** When you capture a thought, the app saves it, reads it back and checks a SHA-256 fingerprint before it says SAVED. Organizing is just a view on top. It never edits the original.
- **You pick the work.** A thought becomes a commitment only when you choose an exact quote from it. Finishing it leaves a receipt, labeled as self-reported, because it's you telling you what you did.
- **One thing in NOW.** The app used to call its suggestions "now." I moved those to "suggest" and gave NOW only to the thing you actually picked. When you finish it, NOW stays empty until you choose again. An empty box can be the right answer.
- **AI only by invitation.** Helpers are off by default. You pick the exact text, you approve a self-hosted route, and every answer keeps its prompt, model and history.

## What broke: February 31st

This is the bug I point people to, and it's in the [case study](docs/CASE_STUDY.md).

JavaScript will happily turn February 31st into a date in March without telling anyone. My app trusted that. So a bad timestamp could quietly reshuffle the order of your saved thoughts while looking totally valid.

The fix: strict date checks everywhere, and bad metadata gets quarantined while the original text stays untouched. The test had to fail before the fix was allowed to pass. Same story with timestamps in different time zones getting sorted as text instead of as actual moments in time.

## How I try to break it

I wrote the specs and decisions. Agents wrote most of the code. Then I went looking for trouble.

The [red-team ledger](docs/RED_TEAM.md) takes real bugs from other open-source apps and asks, could that happen here? Broken backup files, hostile markup, sketchy links, stale browser tabs, duplicate activity, the offline worker failing halfway. Each defect I found here is linked to the test that proves it's fixed. Another app's bug doesn't mean mine has it. It just tells me where to look.

## What it doesn't prove

- The demo is synthetic. The sample content is made up, and browser storage isn't my phone's storage.
- Real self-hosted AI help isn't wired up in public yet. The [current state log](docs/CURRENT_STATE.md) says exactly what's verified and what isn't.
- Voice capture uses whatever the browser provides, and some browsers send audio to their own servers. I can't control that, so I say it.
- The local safety note is a simple keyword check. It doesn't diagnose, alert anyone, delete or send anything.

The real test is people using it on an actual Tuesday, with interruptions and stale tabs and a bad signal. That hasn't happened in public yet.

## If you only check one thing

Read the [case study](docs/CASE_STUDY.md). One spec, one attack, one bug, one fix. That's how I work on everything.

## Receipts

- [README](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/README.md) and [source boundaries](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/SOURCE.md)
- [Shared core](https://github.com/stevenammer/effort-demo/tree/ec864b66edb67107aa040c9163f5b5bb22e84a78/packages/core)
- [Case study](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/docs/CASE_STUDY.md) and [red-team ledger](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/docs/RED_TEAM.md)
- [Voice and safety limits](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/docs/VOICE_AND_SAFETY.md) and [helper connections](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/docs/HELPER_CONNECTIONS.md)
- [Current state and open work](docs/CURRENT_STATE.md)
