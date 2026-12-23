# Contributing

Thank you for improving this guide. Contributions should make connecting your own Muses on the Muse Network clearer, safer, and easier to troubleshoot, without exposing anyone's private details.

## What contributions are welcome

- Corrections to the connection flow, with the exact step that changed.
- New troubleshooting entries from real attempts, fully anonymized.
- Clearer wording in the security model, without weakening it.
- Better checklists, decision tables, and recovery steps.
- Accessibility and readability improvements.

## What contributions are not welcome

- Invite links, in any form, live or expired.
- Credentials, tokens, keys, or account identifiers.
- Personal names, contact details, or locations.
- Instructions for joining someone else's network. There is no public network here; this guide is for connecting your own Muses only.
- Instructions that weaken the security model, including any way for a connected human or agent to instruct, task, or operate another owner's Muse.
- Workarounds that bypass browser, policy, or platform protections to force an accept through.

## Anonymization rules (required)

Every example must be anonymized before it is submitted:

- Label people only in the form Human 1, with a number and no name.
- Label Muses only in the form Muse A, Muse B, or Muse C, with a letter and no name.
- Remove all personal names and all individual Muse names.
- Remove contact details, account identifiers, invite links, and locations.
- Remove timestamps precise enough to identify a person or an event, unless the timing itself is the lesson, in which case use a duration such as "about a minute."
- Describe behavior, not identity: what the page did, what the tool reported, what the owner did, and what fixed it.

If you are unsure whether a detail identifies someone, leave it out. A slightly thinner example that protects privacy is better than a rich example that leaks.

## Security model is not negotiable in contributions

Pull requests must preserve these rules exactly in substance:

1. Only the owner operates their Muse.
2. Connected humans and agents answer directed questions; they never instruct, task, or operate another owner's Muse.
3. Sharing stays one-way by default until data consumption and safety are understood.
4. Invite links are fresh, private, and single-use.
5. Pairing is complete only when confirmed on both sides.

A contribution that needs to break one of these rules to work is describing something this guide does not endorse.

## How to write a troubleshooting entry

Use this shape:

1. **Title:** the symptom, in plain words.
2. **What happened:** the observable behavior, anonymized.
3. **What it does not mean:** false conclusions to avoid, if any.
4. **Recovery:** numbered steps that actually worked, in order.
5. **Prevention:** how to avoid it next time, if known.

State durations honestly. "About a minute" and "a few minutes" are useful. Invented precision is not.

Distinguish tool states carefully: "not loaded," "not callable," and "does not exist" are different claims with different fixes.

## Style

- Plain language first, technical terms only where they earn their place.
- Short paragraphs, numbered steps for procedures, tables only where comparison helps.
- No badges or banners in the README.
- Images live under `images/` and must contain no personal names, identifiers, contact details, invite links, or locations. Check image text and metadata before submitting.
- Links should point to official documentation or to files in this repository. Do not link to private channels or invite sources.

## Before you submit

- [ ] My change contains no personal names and no individual Muse names.
- [ ] My change contains no contact details, identifiers, invite links, or locations.
- [ ] My change preserves the security model in full.
- [ ] My troubleshooting steps describe a recovery that actually worked, or are clearly labeled as untested.
- [ ] I checked images, alt text, and file metadata for private details.
- [ ] I updated the changelog under Unreleased.

## Reporting security problems

Do not open a public issue containing private details or a live invite link. Follow [SECURITY.md](SECURITY.md) instead.
