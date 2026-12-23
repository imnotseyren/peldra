# PELDRA 001 — Subject Inventory Audit
Date: 2026-12-23
Repository: imnotseyren/peldra
Branch: main

## Executive result

The Subject inventory is already populated. Do not restart Subject population from zero.

- Core Subjects in `data.json`: 160
- Core Subject keys in `subject-inventory.json`: 160
- Subject names in `subject-inventory.json`: 4,594
- Core Subjects with no Subject inventory: 0
- Inventory keys not matching a Core Subject ID: 0
- Subject-name duplicates within the same Core Subject inventory (case-insensitive): 0
- Average Subjects per Core Subject: 28.7125
- Minimum Subjects under one Core Subject: 22
- Maximum Subjects under one Core Subject: 65
- Embedded Subject nodes already present in `data.json`: 101 (the app merges the separate inventory with these)

## Additional inventory findings

- `core-topic-inventory.json` contains 4,613 keys and 39,680 Core Topic name entries.
- All 4,594 Subject inventory entries have a corresponding Core Topic inventory group after applying the same ID slugging convention.
- There are 19 additional Core Topic keys outside that direct mapping:
  - 15 legacy top-level keys (for example `mathematics`, `biology`, and `physics`).
  - 4 Subject-ID keys that are not in the Subject inventory and are currently handled by name overrides in `app.js`: Accounting Information Systems, Financial Reporting, Real Estate Finance, and Public Integrity.
- `topic-inventory.json` contains 62 top-level keys and 1,644 Topic names. The two unmatched legacy keys are `mathematics` and `biology`; a separate legacy `neuroscience` group is explicitly mapped in `app.js`.
- The Topic inventory is much less comprehensive than the Subject and Core Topic inventories. Only 62 top-level keys are present, so Topic coverage needs a systematic expansion and audit.
- There are 240 repeated Subject names across different Core Subjects. These are cross-disciplinary overlap candidates, not automatically errors. Preserve valid disciplinary perspectives and review aliases/relationships before merging anything.

## Important interpretation

A populated Subject inventory is not proof that all Subjects are fully researched, academically verified, or perfectly classified. The 4,594 count is the number of stored Subject-name entries, not a claim that all are complete or independently verified.

Likewise, Core Topic and Topic counts are inventory-entry counts, not counts of academically verified concepts.

## Recommended next work

1. Preserve the existing 4,594 Subject entries.
2. Audit the 240 cross-Core-Subject repeated names and classify them as legitimate interdisciplinary entries, aliases, or true duplicates.
3. Review the 19 additional Core Topic keys and the legacy Topic mappings; document and repair mappings where needed without losing content.
4. Expand Topic coverage systematically for all Subjects/Core Topic groups, using manageable batches.
5. Build and audit lesson inventories only after Topic coverage has been expanded.
6. Add source, research-status, and verification metadata without marking entries verified merely because they exist.
7. Validate each batch before integrating it into the Learning Center.

## Source files inspected

- `data.json` — blob SHA: `5edcef2be6ecac41b97bf85942c46cf1135bd70f`
- `subject-inventory.json` — blob SHA: `eb0608812cc9795b634e07a6863f9f295ed60332`
- `core-topic-inventory.json` — blob SHA: `bd4ce5dc1c49d80e518a287c15eb26d5a2b0aa88`
- `topic-inventory.json` — blob SHA: `cb929b0f95585cdb560783e34a4203ad86690c6d`
- `app.js` — inspected for the Learning Center merge and legacy-mapping behavior.

This report records a static inventory audit. It does not claim that runtime testing, academic source verification, or a complete content audit has been performed.
