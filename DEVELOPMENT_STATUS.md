# PELDRA Development Status

Last updated: 2026-12-23
Repository: https://github.com/imnotseyren/peldra
Branch: main
Live site: https://imnotseyren.github.io/peldra/

## Purpose
This file is the concise recovery checkpoint for PELDRA development. GitHub is the source of truth. Read this file first in a new conversation, then inspect only the files needed for the next task.

## Low-lag operating rules
- Keep chat updates short; never paste entire inventories or large source files into chat.
- Inspect only targeted paths, line ranges, or selected records.
- Parse large JSON files inside the tool workflow and return summaries/counts only.
- Avoid re-fetching unchanged files. Re-fetch before writes and whenever a concurrent change is possible.
- Work in small, domain-coherent batches; size batches according to complexity, not a rigid quota.
- Commit each completed batch and verify the changed file/commit.
- Maintain this checkpoint after meaningful progress.
- If chat becomes slow, start a fresh conversation and resume from this file.
- Do not promise zero lag or background execution.

## Current System 001 state
Required hierarchy: **Core Subject → Subject → Core Topics → Topic → Lessons**.

Latest recorded static audit:
- 160 Core Subjects.
- 4,699 reconstructed Subjects under the latest loader-aware audit.
- 39,680 Core Topic inventory name entries, plus base groups embedded in data.json.
- Initial Core Topic coverage exists for all reconstructed Subjects.
- Topic inventory: 62 Subject keys, 281 Core Topic group mappings, 1,644 Topic entries.
- These are structural counts, not proof of academic completeness.

Latest audit: [Core Topic Coverage & Quality Audit](catalog-audits/2026-12-23-core-topic-coverage-audit.md).

## Active phase
**Core Topic quality refinement.** Do not treat initial coverage as completion. Prioritize:
1. Review repeated generic/template-like Core Topic labels in their parent Subject context.
2. Review shallow base Subject structures and strengthen them only where academically justified.
3. Check discipline-specific coverage, duplicate/collision risks, and source support.
4. Preserve useful existing content; never bulk-delete repeated labels or impose arbitrary group-count targets.
5. Once Core Topic quality is sufficiently reviewed, continue systematic Topic expansion, then Lesson development.

## Next exact task
Start with a bounded audit of the most frequently repeated generic Core Topic labels. Select a small sample of affected Subjects across distinct disciplines, compare the groups with discipline-specific taxonomies and authoritative sources, and record recommendations. Do not modify catalog data until the review supports specific, justified changes.

## Source snapshot used by the latest recorded audit
- data.json: 5edcef2be6ecac41b97bf85942c46cf1135bd70f
- subject-inventory.json: eb0608812cc9795b634e07a6863f9f295ed60332
- core-topic-inventory.json: bd4ce5dc1c49d80e518a287c15eb26d5a2b0aa88
- topic-inventory.json: cb929b0f95585cdb560783e34a4203ad86690c6d
- app.js: 847dd544b9930d40183363409114238f719237f3

Always fetch current versions before making edits; these SHAs are historical audit references, not permission to overwrite newer content.

## Validation and reporting
- Static data/schema/integrity checks are allowed during development.
- Incremental runtime tests are allowed (the user's later instruction supersedes the older no-testing-until-complete rule).
- Clearly state which checks were actually performed.
- After every substantial batch, publish an audit report with scope, changes, counts, findings, validation, remaining work, and exact GitHub commit/file links.
- Do not claim academic completeness without source-backed review.

## Project sequence
1. Core Topic quality review and source-backed refinement.
2. Systematic Topic expansion.
3. Lesson development and content quality review.
4. Catalog audit tooling and coverage reporting.
5. Learning Center integration and navigation validation.
6. Comprehensive System 001 validation, then continue the remaining approved PELDRA systems in their established order.


## Completed batch — 2026-12-23, Core Topic template review 01
- Audit report: [Core Topic Template Review — Batch 01](catalog-audits/2026-12-23-core-topic-template-review-batch-01.md).
- Report commit: `6a62ecfd46eaddc227b26ba86595efb580b11a01`.
- Found 871 occurrences of “Applications, integration, and emerging technologies”.
- Found 241 Subjects sharing one exact eight-group engineering-oriented sequence, across 29 ID-prefix groupings.
- Representative groupings: renewable energy (25 Subjects), energy systems (22), materials science (27), and nanotechnology.
- Cross-checked disciplinary boundaries against OECD Frascati Manual 2015 and UNESCO ISCED-F 2013.
- Recommendation: retain broad shared engineering dimensions provisionally, but review for missing discipline-specific coverage; no automatic deletion or renaming.
- Catalog changes: none. Validation: static inventory parsing, frequency/signature counts, sample comparison, and source cross-check. No runtime/browser test.
- Current phase remains Core Topic quality refinement; next batch should sample computing/software and scientific templates.

## Progress-document reconciliation
- The 2026-12-23 loader-aware audit records initial Core Topic coverage for all 4,699 reconstructed Subjects (0 missing groups).
- Older wording in `PELDRA_PROGRESS.md` and `SYSTEM_001_CORE_TOPIC_PROGRESS.md` still describes initial coverage as unfinished and contains stale counts. Treat the current `catalog-audits/2026-12-23-core-topic-coverage-audit.md` and this checkpoint as the latest status until those handoff documents are reconciled.
