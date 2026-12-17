# Audit remediation record — December 2026

Original work branch: `audit/remediation-2026-12`; consolidated into `audit/evidence-registry-license-2026-12`.

This record documents the code changes made in response to the December 2026 static application audit. It describes software behaviour and test coverage; it is not a clinical validation or a claim that any compound combination, preparation, or protocol is safe.

## 1. Reconstitution calculator: serial dilution and instrument capacity

- Calculation results now become invalid whenever an error-level validation warning is present.
- Serial-dilution suggestions are checked against the selected instrument's actual capacity and scale. An over-capacity final draw is a blocking error, not a usable result.
- Reverse calculations continue to use the same selected-instrument capacity validation.
- Blocking warnings remain visible when a result is invalid.
- Added boundary tests for U-100 0.3 mL and 0.5 mL presets, U-40, a 1,000 µL micropipette, exact capacity boundaries, reverse calculations, and equivalent mg/mL versus mcg/µL inputs.

## 2. Synergy engine: combination evidence boundary

- Removed the classification that inferred clinical complementarity because both compounds were individually approved.
- Pairs without a supported combination-specific basis now receive `insufficient_combination_evidence`.
- Curated mechanistic notes are presented as descriptive literature/mechanism context, not as a determination of combination safety or efficacy.
- Deterministic contraindication, major-overlap, shared-receptor, and caution rules retain precedence over the insufficient-evidence state.
- Organ-system coverage now describes multiple distinct pathways without labelling them complementary.

## 3. Protocol scheduler: research observation timeline only

- Removed predefined treatment/titration templates and the dose, titration, vial, and reconstitution editors.
- New timelines start with neutral weekly observation checkpoints; no default quantity or compound-specific administration cadence is supplied.
- The scheduler no longer calculates dose mass, draw volume, syringe units, or vial supply.
- Calendar and CSV exports contain date-based research checkpoint reminders only. Calendar events are all-day and explicitly state that they are not administration reminders or treatment instructions.
- Individual generated checkpoints can be moved to another date within the configured timeline horizon or deleted without changing the rest of their track. These exceptions persist in local storage and are reflected in summaries and exports.
- Investigational/unapproved catalog entries remain selectable and scheduleable, with editable cadence, weekday, observation-window and date controls plus an explicit untested/safety warning. Approved-prescription entries retain the same selection controls and show a separate research-use notice advising verification with a doctor or appropriate specialist. Custom research items are flagged as unverified.
- Legacy dose-related fields remain in the local-storage data type solely for compatibility with previously saved records. On load, old active and saved schedules are normalized to weekly observation checkpoints; legacy cadence, titration, quantity, reconstitution, and completion data are discarded. The retained fields are ignored by the current scheduler, UI, and exports.

## Verification performed

- `bun run lint` — TypeScript check and ESLint passed.
- Focused calculation, synergy, and scheduler tests — 16 passed, 0 failed, including checkpoint move/delete coverage.
- `bun run test:rules` — Firestore rules suite: 19 passed, 0 failed.
- `bun run build` — production build passed.
- `git diff --check` — passed.

## Scope limitations

This remediation is code-level risk reduction. It does not independently validate source literature, provide clinical review, or establish that any combination or research procedure is safe. The scheduler has not been represented as a treatment-planning tool after these changes. Browser-level accessibility and cross-device acceptance testing remain separate work.
