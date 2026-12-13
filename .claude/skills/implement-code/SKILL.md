---
name: implement-code
description: >
  General implementation command for any code change in this project (server or
  client). Analyzes the request, presents a numbered task list for approval, and
  only after explicit approval implements the tasks and verifies them.
  Run as /implement-code <what to implement>.
argument-hint: "<feature, fix or change to implement>"
disable-model-invocation: true
---

# Implement: plan → approve → build

**Request:** $ARGUMENTS

If the request is empty, ask what to implement and stop.

## Step 1: Understand (read only)
- Read `CLAUDE.md`. Read the parts of `docs/product_requirements_document_prd.md` and `.claude/skills/implement-server/api-contract.md` that are relevant to the request.
- Load the skills that apply to the code you will touch (`dotnet-3layer-multiproject` for anything under `server/`; `react-typescript` and `mui-material-ui` for anything under `client/`).
- Inspect the existing code you will change or build on. Reuse existing patterns, names and helpers instead of inventing new ones.
- If something essential is ambiguous (a requirement, not a detail you can decide sensibly), ask one short question and stop.
- **Do not create, edit or delete any file in this step.**

## Step 2: Present the task list and wait
Reply with this and nothing more:

```
## Plan: <short title>

**Goal:** <one sentence>

### Tasks
1. <task>: `<file(s)>`: <what changes and why, in one line>
2. ...
N. Verify: <build / tests / manual check that proves it works>

**Out of scope:** <what you deliberately won't touch, if relevant>
**Assumptions / open points:** <only if any>

Approve to start: reply "approve", "approve 1-3", or tell me what to change.
```

Rules for the list:
- Small, concrete, ordered tasks. Each one names the files it touches.
- Follow the layer order where relevant: domain/application → infrastructure → API → client → tests.
- Always end with a verification task.
- Keep to the request. Don't add refactors or "nice to have" items unless you list them separately as optional.

**Then stop and wait for the user's reply. Do not start implementing in the same turn.**

## Step 3: Handle the reply
- **"approve" / "yes" / "אשר" / "מאושר"**: implement all tasks.
- **Partial approval** (e.g. "approve 1-3", "without 4"): implement only those tasks.
- **Changes requested**: update the list, present it again in the same format, and wait again.
- **Anything unclear**: ask. Never treat silence or an unrelated message as approval.

## Step 4: Implement the approved tasks
- Work through the tasks in order. Track them with the task-list tool if it is available, marking each one done as you finish it.
- Change only what the approved tasks need, following the project conventions and loaded skills. Write clean code: clear names, small focused units, no dead code, no template leftovers, and comments only where they explain *why*.
- If you find that a task needs something that isn't in the approved list (a new file, a design change, a dependency), stop. Explain briefly, propose the addition, and wait for approval before continuing.

## Step 5: Verify and report
- Run the verification task: build, tests, and a quick run of what changed where practical. Fix any failures caused by your changes.
- Report in a few lines: each task ✅/⚠️, files changed, verification results (with the real output for failures), and anything left open.
