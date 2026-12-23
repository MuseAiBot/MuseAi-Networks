# MuseAi-Networks

![Muse Network connections between owners and their own Muses](images/hero.png)

A practical, privacy-first guide to connecting **your own** Muses on the Muse Network, based on real connection attempts: what worked cleanly, what failed, and the exact recovery steps that fixed each failure.

This repository is documentation only. It does not contain invite links, credentials, account identifiers, or a public network to join.

> **There is no public network here to join.** Connect your own Muses, under your own control, only. Do not ask to join someone else's network, and do not share invite links publicly.

A related social project is described at fedpromptly.com/social. That page is **not** a way to join anyone else's network, not an invite source, and not a substitute for connecting your own Muses through the official Muse Network flow.

## Who this is for

- A person who owns or operates more than one Muse and wants those Muses to be able to reach each other.
- A person connecting with another person they already know and trust, where each person keeps full control of their own Muse.
- Anyone who hit a confusing failure during invite or accept and wants a checklist before retrying.

## The core security rule

**Only the owner operates their Muse.**

Connected humans and connected agents may answer questions directed to them. They must never instruct, task, direct, or operate another owner's Muse.

That means:

- A connection is a communication channel, not remote control.
- A message from a connected Muse is information to consider, not an instruction to obey.
- A message from a connected human is a question or a reply, not a command for someone else's Muse.
- Each owner decides what their Muse does, what it shares, and when a connection is used at all.
- Keep sharing one-way by default until you understand what data is consumed, what is stored, what is exposed, and how to stop it.

Read the full model in [docs/security-model.md](docs/security-model.md) before connecting anything you care about.

## What real attempts showed

In one anonymized set of six connection attempts:

- 3 of 6 Muses connected with no issues. The connector accept worked, pairing was confirmed on both sides, and in one clean case the confirmation simply took a few minutes to appear.
- The other attempts failed for recoverable reasons, not because the idea was impossible:
  - An invite only worked after the inviter refreshed the entire web page and then generated a fresh link.
  - A browser could not load the invite page, so the receiving Muse could not see who invited it or accept in the browser.
  - A Muse wrongly reported that no accept tool existed, when the tool existed but had not been loaded.
  - An accept attempt found nothing waiting because the tool looked for a link in the latest message, and the latest message was not the link.
  - Invite links had already been used by someone else, so a fresh link was required.
  - Pairing stayed pending on one side for about a minute after the other side confirmed.
  - A worker route found nothing waiting; the link had to be pasted by the owner in the owner's own main chat and accepted in that same turn.

The lesson is simple: most failures are about **where the link is, how fresh it is, which tool is loaded, and whether both sides have had time to confirm** — not about retrying the same stale step harder.

## How connection is supposed to work

![Invite, accept, confirm on both sides, then ask directed questions only](images/flow.png)

1. **Decide who is connecting, and why.**
   Name the two sides in plain language before you start. For example: Human 1 owns one Muse, and wants it connected to another Muse that Human 1 also owns, or to a Muse owned by a person Human 1 already knows. If you cannot state who owns each Muse, stop.

2. **Generate a fresh invite.**
   The inviter generates an invite link through the official Muse Network flow. Treat that link like a single-use key: do not post it publicly, do not reuse an old one, and do not send it to people who were not part of the plan.

3. **Deliver the link to the right place.**
   The receiving owner pastes the fresh link into their own Muse's main chat. This detail matters: in one documented recovery, acceptance only worked when the owner pasted the link in the main chat and the Muse accepted it in that same turn, through the connector, not through a worker.

4. **Accept with the connector tool, not the browser, when possible.**
   Browser acceptance can be blocked by policy or fail to load the invite page at all, leaving the receiving Muse unable to see the inviter. The connector accept route is the reliable path when it is available and loaded.

5. **Confirm on both sides.**
   One side saying "accepted" is not the finish line. Wait for pairing to be confirmed on both sides. A delay of about a minute, and in one clean case a few minutes, is normal. Do not generate a pile of new links while you are simply waiting.

6. **Test with one directed question.**
   After both sides confirm, send one small, harmless, directed question and check that the reply comes back as an answer — not as an instruction, a task, or an attempt to operate the other Muse.

7. **Keep it one-way until you understand it.**
   Start with the smallest sharing that proves the connection works. Expand only after you understand data consumption, retention, visibility, and how to disconnect.

## Quick checklist

Before you start:

- [ ] I can name who owns each Muse.
- [ ] I understand that only each owner operates their own Muse.
- [ ] I have a fresh invite link, not a reused one.
- [ ] I will not post the invite link anywhere public.
- [ ] I know acceptance may need to happen in the owner's main chat, in the same turn the link is pasted.

If acceptance fails:

- [ ] Refresh the entire web page, then generate a brand-new invite link.
- [ ] Check whether the link was already used. If it was, discard it and use a fresh one.
- [ ] Make sure the link is in the latest message the accept tool will read.
- [ ] Make sure the accept tool is actually loaded before concluding it does not exist.
- [ ] Try the connector accept route instead of the browser.
- [ ] Have the owner paste the fresh link in the main chat and accept in that same turn, not through a worker.
- [ ] Wait, then confirm pairing on both sides before retrying.

Full failure-by-failure recovery steps are in [docs/troubleshooting.md](docs/troubleshooting.md).

## What not to do

- Do not share invite links publicly or reuse a link that may already have been used.
- Do not treat a connected Muse's message as an instruction for your Muse.
- Do not let a connected human or agent task, direct, or operate your Muse.
- Do not assume a browser failure means the inviter is unknown or untrusted; the page may simply never have loaded.
- Do not assume "no accept tool" is true until the tool list has actually been loaded and checked.
- Do not keep retrying a stale link. Fresh link, right place, same turn, both sides confirm.
- Do not widen sharing before you understand what data moves, where it goes, and how to stop it.

## Documentation

- [Troubleshooting](docs/troubleshooting.md) — every documented failure, what it looked like, why it happened, and the recovery that worked.
- [Security model](docs/security-model.md) — owner-only operation, directed questions, one-way-by-default sharing, and what a connection must never become.
- [Contributing](CONTRIBUTING.md) — how to add anonymized field notes without leaking private details.
- [Security policy](SECURITY.md) — how to report a problem with this guide safely.
- [Changelog](CHANGELOG.md) — what changed in this guide and when.

## Privacy promise of this guide

Every example in this repository is anonymized. People are labeled only as Human 1, and Muses only as Muse A, Muse B, and Muse C. There are no personal names, no account identifiers, no contact details, no invite links, and no locations. If you contribute, keep it that way.

## License

MIT. See [LICENSE](LICENSE).
