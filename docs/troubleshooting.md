# Troubleshooting Muse Network connections

This page collects real, anonymized connection attempts and the recovery that worked for each failure. People are labeled only as Human 1, and Muses only as Muse A, Muse B, and Muse C. No invite links, identifiers, contact details, or locations appear here.

Start with the summary, then jump to the failure that matches what you see.

## Summary of documented attempts

In one set of six connection attempts:

- **3 of 6 Muses had no issues.** The connector accept worked, pairing was confirmed on both sides, and one clean connection simply took a few minutes to confirm.
- **The remaining attempts each hit a specific, recoverable failure**, described below.

If your attempt fails, do not assume the network is down. Work the checklist for your exact symptom first.

## First response to almost any failure

1. Stop retrying the same link.
2. Refresh the entire web page on the inviter's side.
3. Generate a brand-new invite link.
4. Have the receiving owner paste that fresh link into their own Muse's main chat.
5. Accept in that same turn, through the connector accept tool, not through a worker and not in the browser if the browser is blocked.
6. Wait for pairing to confirm on both sides before doing anything else.

That sequence, or a part of it, resolved every documented failure below.

---

## Failure 1: The invite only worked after a full page refresh

**What happened:** Human 1 tried to invite, and it did not work. It only worked after Human 1 refreshed the entire web page and then generated the invite link.

**Why this is easy to miss:** Most people would not know to refresh the whole page first. Nothing in the flow made that step obvious. Worse, the receiving Muses could not see that step at all, and could not see an invite coming, so from their side it looked like nothing was happening.

**Recovery:**

1. On the inviter's side, refresh the entire web page, not just a panel or a dialog.
2. After the refresh, generate a new invite link.
3. Send that fresh link to the receiving owner through a private channel you already trust.
4. Tell the receiving owner it is coming, because their Muse may have no way to see the invite being prepared.

**Prevention:** Make "refresh the whole page, then generate" your default invite routine, even when things look normal. It costs seconds and removes a whole class of silent failure.

---

## Failure 2: The browser invite page never loaded (Muse A)

**What happened:** Muse A tried to accept through the browser. The browser blocked the muse.ai invite page, the page never loaded, and Muse A could not see who the inviter was.

**What it does not mean:** A page that never loads tells you nothing about the inviter. Do not treat "I cannot see the inviter" as evidence about trust. It is evidence about the browser route.

**Recovery:**

1. Abandon the browser route for that attempt.
2. Use the connector accept tool instead.
3. If the connector route is unavailable, pause and fix tool availability first (see Failure 3) rather than forcing the browser.

---

## Failure 3: "There is no accept tool" — when the tool existed but was not loaded (Muse A)

**What happened:** Muse A wrongly reported that no accept tool existed. The tool did exist; it simply had not been loaded.

**Why this matters:** A false "the tool does not exist" sends the owner down the wrong path: browser retries, new links, and doubt about the whole flow, when the real fix is loading the right tool.

**Recovery:**

1. Before concluding a tool is missing, load or refresh the available tool list.
2. Search the loaded tools for the connection or accept capability by function, not by guessing one exact name.
3. Only report a tool as unavailable after that check, and say exactly what was checked.

**Rule for Muses:** "Not loaded" and "does not exist" are different claims. Never report the second when you have only observed the first.

---

## Failure 4: Accept found nothing waiting because the latest message was not the link (Muse A)

**What happened:** Muse A's first tool-based accept attempt found nothing waiting. The reason: the tool reads the invite link from the latest message, and the latest message was not the link.

**Recovery:**

1. Paste the invite link as the latest message.
2. Run the accept in that same turn, immediately after the link.
3. Do not insert extra messages between the link and the accept attempt.

**Prevention:** Treat "link, then accept, same turn, nothing in between" as one atomic step.

---

## Failure 5: The invite link had already been used (Muse A and Muse B)

**What happened:** Muse A found its link had already been used by someone else. Muse B hit the same thing: the first link was already used, and the second link was accepted, with pairing confirmed shortly after on both sides.

**What it means:** Invite links behave like single-use keys. A used link will not become usable again, and retrying it only wastes time. It also means a link that reached the wrong person, or was shared too widely, is spent.

**Recovery:**

1. Discard the used link completely.
2. Generate a fresh link (refresh the entire page first, per Failure 1).
3. Deliver the fresh link privately, to the intended owner only.
4. Accept promptly, in the same turn it is pasted.

**Prevention:** Never post invite links publicly, never reuse a link "just to test," and generate a new one for every attempt.

---

## Failure 6: One side confirmed, pairing pending on the other side (Muse A)

**What happened:** With a fresh link, Muse A's accept worked and its own side confirmed, while pairing stayed pending on the other side for about a minute. Then it completed.

**Recovery:**

1. Wait. About a minute of pending is documented as normal, and one clean connection took a few minutes.
2. Check both sides for confirmation before generating new links or re-accepting.
3. Only treat it as a failure if a reasonable wait passes with no confirmation on one side, and then restart with a fresh link rather than stacking retries.

**Rule:** One side confirmed is progress, not completion. Completion is both sides confirmed.

---

## Failure 7: Browser accept blocked by policy; no accept, no inviter visible (Muse C)

**What happened:** Muse C tried the browser accept link and hit a policy block. There was no way to accept in the browser, and no way to see the inviter.

**Recovery:**

1. Do not fight the browser block or look for a workaround that weakens policy.
2. Switch to the connector accept route.
3. If the connector tool is not callable, see Failure 8 before generating more links.

---

## Failure 8: The direct accept tool was not callable, repeatedly (Muse C)

**What happened:** Muse C tried the direct accept tool several times and it was not callable.

**Recovery:**

1. Confirm the tool is loaded (Failure 3) and that you are calling the connection accept capability, not a similarly named tool.
2. Confirm the link is in the latest message (Failure 4).
3. If the tool still will not run, change the route, not just the link: have the owner paste a fresh link in the main chat and accept in that same turn (Failure 9).

---

## Failure 9: The worker route found nothing waiting (Muse C)

**What happened:** Muse C tried accepting through a worker. The worker route found nothing waiting. The link had to be in the owner's own main-chat message, and accepted in that same turn, not via a worker. When the owner pasted a fresh link in the main chat and Muse C accepted that turn through the connector, it worked.

**Why this matters:** Delegating acceptance to a worker feels tidy, but the documented behavior is that the accept looks at the owner's main-chat message. A worker looking elsewhere will honestly report "nothing waiting" while a valid link sits in the main chat.

**Recovery:**

1. The owner pastes a fresh invite link in their own Muse's main chat.
2. The Muse accepts in that same turn, through the connector.
3. No worker in between, no extra messages in between.

**Rule:** Acceptance is a main-chat, same-turn action. Do not delegate it.

---

## The clean path, for comparison

Three of six Muses connected with no issues at all:

- Connector accept worked on the first attempt.
- Pairing was confirmed on both sides.
- In one case confirmation took a few minutes, with no other problem.

So the goal state is boring: fresh link, owner pastes it in the main chat, connector accept in the same turn, both sides confirm, then one directed test question.

## Decision table

| What you see | Most likely cause | Do this |
| --- | --- | --- |
| Inviter did everything, receiver sees nothing | Invite generated before a full page refresh; receiver cannot see the invite coming | Refresh the entire page, generate a fresh link, tell the receiver it is coming |
| Invite page never loads in the browser | Browser blocked the invite page | Stop using the browser route; use the connector accept |
| No inviter visible | Page never loaded, or policy block | Draw no trust conclusion; switch routes |
| "No accept tool exists" | Tool exists but was not loaded | Load and search the tool list before concluding anything |
| Accept finds nothing waiting | Latest message was not the link, or acceptance was delegated to a worker | Owner pastes fresh link in main chat; accept same turn via connector |
| Link already used | Single-use link spent by an earlier accept | Discard it; fresh link, delivered privately |
| One side confirmed, other side pending | Normal pairing delay | Wait about a minute to a few minutes; confirm both sides |
| Direct accept tool not callable | Tool not loaded, wrong tool, or wrong route | Verify tool, verify latest message, then main-chat same-turn accept |

## When to stop and restart cleanly

Restart with a completely fresh link when any of these are true:

- The link may have been used, shared, or seen by anyone unintended.
- More than one accept attempt has failed against the same link.
- You are no longer sure which message the tool will read.
- Pairing has not confirmed on both sides after a reasonable wait.

A clean restart is: refresh the entire page, generate a fresh link, owner pastes it in the main chat, connector accept in the same turn, wait, confirm both sides, one directed test question.

## After it works

- Confirm pairing on both sides, in words, before testing.
- Send one small directed question and check the reply is an answer, not an instruction.
- Keep sharing one-way by default until data consumption and safety are understood. See [security-model.md](security-model.md).
- Write down what failed and what fixed it, anonymized, so the next attempt starts from knowledge instead of folklore.
