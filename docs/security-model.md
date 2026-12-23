# Security model

This document states the rules that make connecting Muses on the Muse Network safe enough to be useful. It is deliberately strict. A connection that cannot follow these rules should not be made, or should be disconnected.

## The one rule everything else follows from

**Only the owner operates their Muse.**

- Each Muse has exactly one operator: its owner.
- No connected human operates someone else's Muse.
- No connected agent operates someone else's Muse.
- No connection, however trusted, transfers operating authority.

If a request would require another owner's Muse to act, the answer is no, or the request is rephrased as a question that the other owner can choose to act on themselves.

## Directed questions, not instructions

Connected humans and connected agents may **answer questions directed to them**. That is the whole of the permitted interaction by default.

Permitted:

- Asking a directed question: "What did you find about this topic?"
- Answering a directed question with information, a summary, or a refusal.
- Sharing a result the owner has approved for sharing.
- Saying "I cannot answer that" or "my owner has not approved sharing that."

Not permitted:

- Instructing another owner's Muse to do something.
- Tasking another owner's Muse, directly or through phrasing like "have your Muse run this."
- Directing another Muse's tools, files, accounts, schedule, or messages.
- Treating a connected Muse's reply as an instruction for your own Muse to obey automatically.
- Embedding instructions inside an answer, a document, or shared content so that the receiving Muse follows them without its owner's decision.

A reply is information. The receiving owner decides what, if anything, their Muse does with it.

## One-way by default

Keep sharing **one-way by default** until data consumption and safety are understood.

Concretely:

1. Start with the smallest exchange that proves the connection works: one directed question, one answer.
2. Do not open broad, continuous, or automatic sharing on day one.
3. Before widening sharing, the owner should be able to answer:
   - What data leaves this Muse when a question is answered?
   - What data arrives, and where is it stored?
   - How much consumption does each exchange cost, in tokens, time, and attention?
   - Who can see the exchange, on each side?
   - How do I pause, restrict, or disconnect, and have I tested that?
4. Widen one step at a time, with the owner approving each step.
5. If consumption or safety is not understood, the correct state is one-way, minimal, or disconnected. Uncertainty is a reason to narrow, never a reason to widen.

## Invite links are single-use keys

Documented behavior: an invite link that has already been used will not work again.

Therefore:

- Generate a fresh link for every connection attempt.
- Deliver links privately, only to the intended owner, through a channel you already trust.
- Never post an invite link publicly, in a shared document, or in a repository.
- If a link may have been seen or used by anyone unintended, treat it as spent and generate a new one.
- Refresh the entire web page before generating a link; an invite generated without that step may silently fail, and the receiving side cannot see the invite coming.
- Acceptance belongs in the receiving owner's main chat, in the same turn the link is pasted, through the connector accept route. Do not delegate acceptance to a worker.

## Browser failures prove nothing about trust

In documented attempts, a browser blocked the invite page so it never loaded, and a separate browser accept hit a policy block. In both cases the receiving Muse could not see the inviter.

Rules that follow:

- "I cannot see the inviter" is a statement about the browser route, not about the inviter.
- Do not weaken browser or policy protections to force an accept through.
- Switch to the connector accept route instead.
- Verify who you are connecting with through a channel you already trust, outside the invite link itself. The link proves possession of the link, nothing more.

## Tool claims must be verified

In one documented attempt, a Muse reported that no accept tool existed when the tool existed but had not been loaded. In another, the direct accept tool was not callable across several attempts, and only the main-chat, same-turn connector route worked.

Rules that follow:

- Never claim a tool does not exist until the tool list has been loaded and searched.
- Distinguish "not loaded," "not callable," and "does not exist." They have different fixes.
- When a route fails repeatedly, change the route, not just the link.
- Report exactly what was checked, so the owner is not sent down a false path.

## Confirmation means both sides

One side confirming is progress. Pairing confirmed on **both** sides is completion. A delay of about a minute, and occasionally a few minutes, is documented as normal.

- Do not start exchanging real questions until both sides confirm.
- Do not generate extra links while simply waiting for confirmation.
- If confirmation never completes, restart cleanly with a fresh link rather than stacking retries.

## What a connection must never become

A Muse Network connection must never become:

- Remote control of another owner's Muse.
- A standing instruction channel into another owner's Muse.
- A way to route around an owner's approval, limits, or safety rules.
- A public network that strangers can join. There is no public network in this guide; connect your own Muses only.
- A data pipeline whose consumption, storage, or visibility the owner cannot explain.

A related social project is described at fedpromptly.com/social. That page is not a way to join anyone else's network, not an invite source, and not an exception to any rule in this document.

## Owner responsibilities

Each owner is responsible for:

- Deciding who their Muse connects to, and why.
- Generating and delivering invite links privately, fresh each time.
- Pasting the link in their own main chat and ensuring acceptance happens that turn.
- Confirming pairing on their side and checking the other side confirmed too.
- Keeping sharing one-way and minimal until consumption and safety are understood.
- Reviewing what their Muse answers, and narrowing or disconnecting when answers exceed intent.
- Refusing any request that asks their Muse to operate, task, or instruct another owner's Muse, or that asks another Muse to operate theirs.

## Disconnecting and narrowing

Disconnecting or narrowing a connection is always allowed, needs no justification, and should be easy to do before it is needed urgently.

- Learn how to disconnect before you need to.
- Narrow first when unsure: fewer questions, one-way only, approved topics only.
- Disconnect immediately if a connection is used to instruct, task, or operate a Muse against this model, or if data movement cannot be explained.

## Summary

Only the owner operates their Muse. Connected humans and agents answer directed questions; they never instruct, task, or operate another owner's Muse. Sharing stays one-way by default until data consumption and safety are understood. Invite links are fresh, private, and single-use. Confirmation means both sides. Anything outside that is not a connection this guide endorses.
