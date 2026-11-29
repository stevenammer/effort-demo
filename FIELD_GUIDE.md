# E.F.F.O.R.T. public demo

## A field guide to keeping a thought intact while your brain runs off with the ladders

*AI-assisted editorial draft for Steven Ammer's public GitHub field-guide collection. Reporting cutoff is public commit [`ec864b6`](https://github.com/stevenammer/effort-demo/tree/ec864b66edb67107aa040c9163f5b5bb22e84a78). This book covers the fictional browser walkthrough and its public shared core.*

## 1. Save original before the helpful machinery wakes up

Open the public walkthrough and type a thought. The screen offers organization, attention spans, threads, commitments, proof, exploration, files, and a small Engine Room full of the sort of plumbing that becomes fascinating only after it has eaten a week of your life.

Before any of that, E.F.F.O.R.T. makes one promise. The original is saved, read back, and checked with SHA-256 before the application says SAVED.

E.F.F.O.R.T. stands for Executive Function For Organizing Random Thoughts. Its public demo is a browser-only walkthrough with fictional data. It has no account, backend, or API key. The organizing view can help sort a capture. The capture itself remains the source. [README](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/README.md)

This matters because a productivity tool can become a small authoritarian state with excellent typography. It sees a fragment, infers a project, promotes it into a task, and later presents this administrative coup as assistance. E.F.F.O.R.T. takes a stricter route. A thought becomes work only through an explicit human choice. Completing the work leaves a self-reported receipt. There's a person behind that checkmark telling you what they did.

The public code calls this a synthetic walkthrough, and it keeps the boundary clear. Sample content is fabricated. Browser storage is separate from native phone storage. The repository's source note says that private captures, communication history, and personal aliases are absent. [Source and boundaries](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/SOURCE.md)



## 2. A calm surface with a lot of receipts underneath

The demo's architecture has a common core, storage adapters, a command line interface, and a browser interface that uses generated copies of the core checked for drift. The core handles capture, exact readback verification, organization, safe reading, explicit commitments, protected NOW, hold and resume. The storage layer has append-only JSONL files, IndexedDB, and SQLite adapters with shared conformance tests. [Open core](https://github.com/stevenammer/effort-demo/tree/ec864b66edb67107aa040c9163f5b5bb22e84a78/packages/core)

The public application adds an Attention Span directory with nested posts and replies. A person can create a span, post, reply, return to a held item, and keep the original writing visible. The choice history records an exact quote rather than extracting a vague mission statement from the steam rising off a sentence.

There is exploration too. A person can branch from a thought, choose a dial, distill an insight or tension, and prepare it as a proposal. The proposal keeps its lineage. Selecting it as a next step takes its own deliberate action. The boundary appears fussy until the first time a polished idea tries to quietly impersonate a commitment. [Exploration contract](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/docs/EXPLORATION.md)

Files follow the same temperament. The browser stores exact selected bytes, supplies passive text previews and downloads, and retains damaged raw records for recovery. A preview displays the file as text. Links stay data. The readable view accepts a bounded Markdown subset and treats unsafe references as literal text. [Artifact rules](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/docs/ARTIFACTS.md)

The design has a useful recurring principle. The tool can interpret. The person chooses.

## 3. The bug was February 31st, which has fooled better institutions

The project's published case study starts with a simple invariant. The original is sacred. It then follows a real defect in the demo code.

JavaScript will normalize an impossible calendar date. February 31st can become a date in March without ringing a bell, sending a letter, or offering even the basic courtesy of looking embarrassed. E.F.F.O.R.T. initially trusted that behavior in metadata validation. A malformed timestamp could therefore affect the ordering of saved thoughts while looking valid.

The fix was strict shared date validation. A timestamp has to be calendar-valid. Invalid metadata is quarantined. The original text stays untouched. A test has to fail before the repair earns its green light. The case study also documents a sorting problem where ISO timestamps with different UTC offsets were ordered as strings rather than as actual instants. [Case study](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/docs/CASE_STUDY.md)

The red-team ledger broadens that method. It takes documented failures in other open-source products and turns them into hypotheses, while stating that an upstream defect doesn't establish the same defect here. It covers malformed restore files, hostile markup, unsafe links, stale browser tabs, timestamp boundaries, duplicate activity, and offline-worker failure paths. The ledger identifies defects found in this project and links each repair to test evidence. [Red-team ledger](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/docs/RED_TEAM.md)

This is one of the more reusable parts of the project. A happy-path demo tells a pleasant story. A repository that preserves its own failed assumptions gives the next builder a map of the swamp.

## 4. Help arrives only by invitation

E.F.F.O.R.T. includes an optional helper protocol, and its boundaries are unusually explicit. Helpers are off by default. A person selects the exact text, approves a self-hosted route, and can inspect prompt, model, and lineage records. The pinned source includes a fixture-tested HTTPS companion continuation. Its own notes say that continuation was unpublished and leave a real user-network connection and self-hosted inference open. [Helper connections](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/docs/HELPER_CONNECTIONS.md)

The latest cutoff changes the helper prompt for small local models. The evidence is a code and test change. Model wisdom, accuracy, privacy, and availability require their own evidence. The repository's own current-state log is disciplined about this distinction. It reports staged test results and browser checks while leaving actual self-hosted inference, wider fault coverage, and other parity work open. [Current state](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/docs/CURRENT_STATE.md)

Voice capture has similarly narrow boundaries. It requires an explicit selection. It uses browser-provided recognition when available. Its transcript starts as editable draft text and becomes an original only after a person saves it. The project says browser vendors may send microphone audio to their own service and that the app can't control that. A local safety note is a limited keyword check. It doesn't diagnose, alert, delete, or transmit a capture. [Voice and safety limits](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/docs/VOICE_AND_SAFETY.md)

These limits can feel almost aggressively unglamorous. Good. A tool handling half-formed thoughts should earn every extra power it asks for.

## 5. The public demo is a useful map, with blank spaces marked blank

The demo has public evidence of a lot of engineering work. The README gives reproduction steps with `npm ci`, `npm test`, and a local server. The package exposes checks for syntax, public-source boundaries, core drift, mutations, Android shell preparation, and tests. The source note distinguishes inherited deterministic organization logic from new browser code. [Package scripts](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/package.json)

The same sources state what is absent. Browser exports differ from native backups. The demo leaves some native voice, sync, agent, and executor workflows outside its scope. A checksum verifies local bytes. Authorship and completion remain outside the checksum's reach. The Android shell is described separately in the public source.

Those distinctions give the project its useful lesson. Executive-function software should protect the meaning of a thought before it improves the appearance of progress. Keep the original. Make commitments explicit. Mark receipts as self-reported. Preserve lineage. Provide recovery paths. Let a person decide when a draft is merely interesting and when it deserves a place in NOW.

The future proof is daily use by real people under real interruption, real loss of attention, stale tabs, rough networks, and the world-famous final boss of any organization system, next Tuesday. This repository offers a public way to inspect the current design. The outcome still belongs to a person having an actual Tuesday.

## Why the suggestion moved out of NOW

The continuity release notes record a concrete interface change. The command-line tool used to call inferred suggestions `now`. The project moved those results to `suggest` and gave `now` to an explicitly activated commitment. Finishing the current item leaves NOW empty until the person picks another. An empty box can be a good decision. Software will spend remarkable amounts of money fighting you on this.

The storage design follows the same logic. Promote an exact span from a saved capture. Store the resulting commitment separately. Keep the relevant source and verify it before acting on it. The adapter tests exercise the same behavior across storage backends. The browser's large-store behavior remains its own test question because a bounded screen can still fetch the whole workspace underneath. The Nov 29 offline suite rerun passed 494 tests at this source revision. That run covers the repository's fixtures and does not add a native-device or live provider result. [Continuity and scale notes](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/docs/CURRENT_STATE.md)

### Receipts

- [Public walkthrough README](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/README.md)
- [Source boundary statement](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/SOURCE.md)
- [Shared core](https://github.com/stevenammer/effort-demo/tree/ec864b66edb67107aa040c9163f5b5bb22e84a78/packages/core)
- [Case study of an attack and fix](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/docs/CASE_STUDY.md)
- [Current state and open work](https://github.com/stevenammer/effort-demo/blob/ec864b66edb67107aa040c9163f5b5bb22e84a78/docs/CURRENT_STATE.md)
