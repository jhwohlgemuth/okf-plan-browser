# Templates

## Plan layout

```text
.wiki/
  index.md                 # portfolio index
  _assets/                 # wiki-wide non-Markdown artifacts
  some-plan.md             # single-file option
  another-plan/
    index.md               # folder-format Plan entrypoint
    notes.md               # any number of adjacent Markdown documents
    _assets/               # this plan's images and other non-Markdown artifacts
```

When moving `some-plan.md` to `some-plan/index.md`, update inbound links and index, network, and lane references. Link from `index.md` to `notes.md` or `_assets/image.png` with paths relative to `index.md`.

## Prioritized portfolio index

Keep every active executable plan in this root index table, ranked once in recommended execution order. Update ranks after additions, retirement, or dependency changes. Coordination Epics may be linked elsewhere in the index.

```markdown
# Executable plans

| Order | Plan | Outcome |
|---|---|---|
| 1 | [First plan](first-plan.md) | Remaining outcome |
| 2 | [Second plan](second-plan/index.md) | Remaining outcome |
```

## Executable plan metadata

```yaml
---
type: Plan
title: Short outcome
description: One-sentence remaining outcome.
created: "2026-11-23T21:07:56Z"
updated: "2026-11-23T21:07:56Z"
difficulty: low | medium | high | mixed | not-assessed
impact: low | medium | high | critical | mixed | not-assessed
package: [non-empty, owners]
tags: [focused, terms, os:linux]
status: planned | in-progress | waiting-on-validation
execution: phased
phase_budget_hours: 5
---
```

Replace the example timestamps with the actual current UTC time, or use the current UTC date in `YYYY-MM-DD` form. On creation, use the same value for both fields. Keep `created` unchanged and refresh `updated` whenever the plan or its supporting material changes. Date-only values count as midnight UTC when compared with timestamps.

Use `in-progress` only while at least one remaining execution phase has `- Status: in-progress`. A plan with only `ready`, `planned`, or `blocked` phases is not in progress; keep its plan status `planned` unless validation is genuinely pending.

Use canonical `os:<name>` tags only when work or validation is platform-conditioned. The supported
labels are listed in `SKILL.md`; architecture and package formats remain ordinary tags.

## Coordination metadata

An Epic is a non-executable plan of plans. Use `execution: coordination`, omit `phase_budget_hours`, and include no execution phases. State the shared outcome, what the linked plans cover, current decisions and blockers, and how completion will be recognized. Link to atomic executable child plans with relative `.md` links. The browser also displays older plans with zero parsed phases as Epics; add coordination metadata when maintaining those files. Epic time is excluded from portfolio effort totals so child estimates are not counted twice.

```yaml
---
type: Plan
title: Shared outcome
description: One-sentence outcome across linked plans.
created: "2026-11-23T21:07:56Z"
updated: "2026-11-23T21:07:56Z"
difficulty: high
impact: critical
package: [workspace]
tags: [coordination]
status: planned
execution: coordination
---
```

```markdown
# Outcome

What this Epic coordinates and the completion condition.

# Child plans

- [First executable plan](./first-plan.md) — what it delivers.
- [Second executable plan](./second-plan.md) — what it delivers.

# Current coordination

Decisions, dependencies, and blockers that affect more than one child plan.
```

## Execution phase

```markdown
# Execution phases

## EXP-01 — Single mergeable outcome

- Status: planned
- Budget: 5 active hours maximum
- Prerequisites: none
- Exact write set: `path/to/file.rs`, `path/to/tests.rs`
- Primary integration lock: library API
- Outcome: One observable result.
- Focused validation: `cargo test -p package focused_test`
- Handoff: Evidence to record and the next eligible phase.
```

Use a named external system instead of paths for operational validation. Remove this entire block after completion; do not change its status to `done`.

## Incomplete handoff

```markdown
## Handoff

- Verified baseline: commit and relevant evidence.
- Changed files: exact paths.
- Validation run: commands and outcomes.
- Remaining defect: precise failure or missing prerequisite.
- Next action: one executable step.
```
