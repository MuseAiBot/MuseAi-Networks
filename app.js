"use strict";

/* MuseAi Networks: connection checklist + failure-mode explorer.
   Anonymized guide data only. No identifiers, no invitation material.
   State is local to this page; nothing is sent anywhere. */

const STEPS = [
  {
    id: "name-the-pair",
    title: "1. Name the pair, in plain words",
    body: "Write down which Muse sends and which Muse receives, and the single job the connection exists to do. If the job cannot be said in one sentence, the scope is not ready.",
  },
  {
    id: "confirm-owner",
    title: "2. Confirm the owner operates each Muse",
    body: "Only the owner operates their Muse. Verify you control both sides yourself before connecting anything. A connection is a message path, never a transfer of control.",
  },
  {
    id: "one-way-first",
    title: "3. Set direction: one-way by default",
    body: "Start with a single direction. Add a return path later only for a named reason, such as an acknowledgement, and keep that return path as narrow as possible.",
  },
  {
    id: "scope-the-share",
    title: "4. Scope what may cross",
    body: "Decide what kinds of content may cross: status notes, drafts, files, or requests. Everything not on the list stays put. Review sharing rules before the first real message.",
  },
  {
    id: "test-small",
    title: "5. Send one small test, then read it back",
    body: "Send a harmless test message, confirm it arrived where expected, and confirm nothing extra arrived with it. Verify from the receiving side, not from memory.",
  },
  {
    id: "know-the-exit",
    title: "6. Prove you can disconnect",
    body: "Find the disconnect or rule-removal control before you need it. A connection you cannot revoke is not a setup, it is a liability.",
  },
];

const FAILURE_MODES = [
  {
    id: "wrong-direction",
    title: "Messages flow the wrong way",
    symptom: "Replies or content appear on the side that was meant to only send.",
    cause: "A return path was enabled by default or added without a named reason.",
    fix: "Remove the return path, re-check the sharing rules, and repeat the small test from step 5.",
  },
  {
    id: "over-sharing",
    title: "More crosses than intended",
    symptom: "Files, context, or detail show up that were never meant to be shared.",
    cause: "Scope was set by habit instead of by the list from step 4.",
    fix: "Narrow the rules to the named job, then send a fresh test and read the receiving side carefully.",
  },
  {
    id: "silent-drop",
    title: "Nothing arrives, no error shown",
    symptom: "The sending side looks fine and the receiving side stays empty.",
    cause: "A held draft, a paused rule, or a connection that was never fully confirmed.",
    fix: "Check for held or pending items first, confirm the connection state, and resend one small test.",
  },
  {
    id: "stale-rules",
    title: "Old rules outlive the job",
    symptom: "A finished project still has a live path into another Muse.",
    cause: "The exit from step 6 was never used when the work ended.",
    fix: "Disconnect finished connections, and review remaining ones on a schedule you choose.",
  },
  {
    id: "secret-leak",
    title: "A secret ends up in a shared place",
    symptom: "Credentials or private identifiers appear in a doc, screenshot, or message.",
    cause: "Debugging in public, or pasting setup material where others can read it.",
    fix: "Remove it, rotate anything exposed through the proper secure flow, and keep setup material private.",
  },
];

const state = {
  done: new Set(),
  mode: "steps",
  failureId: FAILURE_MODES[0].id,
};

const stepsPanel = document.getElementById("stepsPanel");
const failuresPanel = document.getElementById("failuresPanel");
const failureList = document.getElementById("failureList");
const failureDetail = document.getElementById("failureDetail");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const tabSteps = document.getElementById("tabSteps");
const tabFailures = document.getElementById("tabFailures");

function renderSteps() {
  stepsPanel.innerHTML = "";
  for (const step of STEPS) {
    const done = state.done.has(step.id);
    const row = document.createElement("article");
    row.className = "step" + (done ? " done" : "");

    const button = document.createElement("button");
    button.type = "button";
    button.className = "check";
    button.textContent = done ? "✓" : "";
    button.setAttribute("aria-pressed", String(done));
    button.setAttribute("aria-label", (done ? "Uncheck: " : "Check: ") + step.title);
    button.addEventListener("click", () => {
      if (state.done.has(step.id)) state.done.delete(step.id);
      else state.done.add(step.id);
      renderSteps();
      renderProgress();
    });

    const text = document.createElement("div");
    const heading = document.createElement("h3");
    heading.textContent = step.title;
    const body = document.createElement("p");
    body.textContent = step.body;
    text.append(heading, body);
    row.append(button, text);
    stepsPanel.append(row);
  }
}

function renderProgress() {
  const total = STEPS.length;
  const done = state.done.size;
  progressBar.style.width = Math.round((done / total) * 100) + "%";
  progressText.textContent =
    done === total
      ? total + " of " + total + " steps verified — now break it in the failure modes."
      : done + " of " + total + " steps verified";
}

function renderFailures() {
  failureList.innerHTML = "";
  for (const mode of FAILURE_MODES) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "failure";
    const title = document.createElement("b");
    title.textContent = mode.title;
    const symptom = document.createElement("span");
    symptom.textContent = mode.symptom;
    button.append(title, symptom);
    button.addEventListener("click", () => {
      state.failureId = mode.id;
      renderFailureDetail();
    });
    failureList.append(button);
  }
  renderFailureDetail();
}

function renderFailureDetail() {
  const mode = FAILURE_MODES.find((item) => item.id === state.failureId) || FAILURE_MODES[0];
  failureDetail.innerHTML = "";
  const heading = document.createElement("h3");
  heading.textContent = mode.title;
  const cause = document.createElement("p");
  cause.textContent = "Likely cause: " + mode.cause;
  const fix = document.createElement("p");
  fix.textContent = "Fix: " + mode.fix;
  failureDetail.append(heading, cause, fix);
}

function setMode(mode) {
  state.mode = mode;
  const stepsActive = mode === "steps";
  stepsPanel.hidden = !stepsActive;
  failuresPanel.hidden = stepsActive;
  tabSteps.setAttribute("aria-selected", String(stepsActive));
  tabFailures.setAttribute("aria-selected", String(!stepsActive));
}

tabSteps.addEventListener("click", () => setMode("steps"));
tabFailures.addEventListener("click", () => setMode("failures"));
document.getElementById("resetBtn").addEventListener("click", () => {
  state.done.clear();
  renderSteps();
  renderProgress();
  setMode("steps");
});

renderSteps();
renderProgress();
renderFailures();
