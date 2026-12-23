# PELDRA System 001 — Core Topic Coverage & Quality Audit

Date: 2026-12-23
Repository: imnotseyren/peldra
Branch: main
Scope: Static cross-file audit of the live catalog and loader. No catalog data or application code was modified.

## Executive result

The live catalog has an initial Core Topic group for every Subject reconstructed through the current `app.js` loader. This is a coverage finding only; it does not establish that the groups are academically comprehensive, discipline-specific, or source-verified.

- Core Subjects in `data.json`: 160
- Base Subject nodes embedded in `data.json`: 101
- Supplemental Subject names in `subject-inventory.json`: 4,594
- Combined Subject nodes after applying loader merge behavior and inventory-key recovery: 4,699
- Core Topic inventory keys: 4,613
- Core Topic inventory name entries: 39,680
- Total merged Core Topic groups, including base groups retained from `data.json`: 39,963
- Subjects with at least one merged Core Topic group: 4,699
- Subjects with no merged Core Topic groups: 0
- Core Topic inventory keys that do not resolve to a Subject in the reconstructed catalog: 0
- Topic inventory subject keys: 62
- Topic inventory Core Topic groups: 281
- Topic inventory Topic entries: 1,644

## Quality findings

### 1. Generic repeated group names — high-priority review

Several broad, template-like Core Topic names recur across large numbers of Subjects. Examples include:

| Repeated group name | Subject count |
|---|---:|
| Applications, integration, and emerging technologies | 871 |
| Foundations, models, and computational principles | 453 |
| Architecture, components, and system design | 453 |
| Algorithms, methods, and implementation | 453 |
| Data, representation, and information management | 453 |
| Development workflows, tools, and engineering practice | 453 |
| Testing, evaluation, reliability, and quality | 453 |
| Security, privacy, ethics, and governance | 453 |

These are review candidates, not automatically invalid in every discipline. However, their unusually broad reuse suggests that many Subjects may have received templated rather than sufficiently discipline-specific Core Topic coverage. They must be checked against each Subject's recognized subfields, theories, methods, applications, and professional practice. Do not delete or rename them in bulk without reviewing parent Subject context.

### 2. One case-insensitive inventory collision (handled by the loader)

The Computer Science base Subject contains `Software Systems`, while the supplemental Core Topic inventory also lists `Software systems`. These are a case-insensitive name collision, not two groups in the final merged catalog: the current `app.js` loader detects the existing name and skips the supplemental entry. The retained base group has 2 Topics and 6 Lessons. No content was deleted or changed. Keep this collision documented and avoid treating it as a duplicate in merged-catalog counts.

### 3. Uneven group counts

Across 4,699 reconstructed Subjects:
- Minimum groups per Subject: 2
- Maximum groups per Subject: 22
- Average groups per Subject: 8.50
- Subjects with fewer than 5 groups: 86
- Subjects with fewer than 10 groups: 3,778
- Subjects with more than 20 groups: 2

The 86 Subjects with fewer than 5 groups are the initial base Subject nodes embedded in `data.json`; they have two or three embedded Core Topic groups each. These may be intentionally broad starting structures, but they are priority candidates for depth review. Group count alone is not a quality score and must not be used as a fixed target.

### 4. Topic inventory remains a separate expansion phase

The separate `topic-inventory.json` currently contains 62 Subject keys, 281 Core Topic group mappings, and 1,644 Topic entries. The rest of the catalog should not be treated as Topic-complete. The agreed sequence is to finish the Core Topic quality and coverage audit first, then expand Core Topics into meaningful Topics and Topics into Lessons.

## Method and limitations

- Read the current `data.json`, `subject-inventory.json`, `core-topic-inventory.json`, `topic-inventory.json`, and `app.js` from `main`.
- Reconstructed Subject creation and Core Topic merge behavior using the current loader's ID and name rules.
- Counted entries, checked inventory-key resolution, checked empty groups, and compared Core Topic names case-insensitively within each Subject.
- Repeated names across different Subjects were treated as review signals, not automatically as duplicates.
- This was a static structural audit only. No external academic source verification, runtime test, browser test, or manual user-flow test was performed.

## Next actions

1. Preserve all existing catalog content while investigating the repeated generic group templates.
2. Review the 86 base Subjects with only two or three embedded Core Topic groups.
3. Resolve the Computer Science case-insensitive duplicate after checking child content.
4. Begin domain-specific, source-backed Core Topic refinement in manageable batches; avoid arbitrary group-count targets and avoid padding.
5. For each batch, record sources, parent Subject IDs, additions/changes, duplicate checks, and validation results.
6. Once Core Topic refinement and coverage are audited, proceed to systematic Topic expansion, then Lesson development.
7. Update the progress handoff from live repository state after each substantial batch.

## Files inspected

- `data.json` — blob SHA: `5edcef2be6ecac41b97bf85942c46cf1135bd70f`
- `subject-inventory.json` — blob SHA: `eb0608812cc9795b634e07a6863f9f295ed60332`
- `core-topic-inventory.json` — blob SHA: `bd4ce5dc1c49d80e518a287c15eb26d5a2b0aa88`
- `topic-inventory.json` — blob SHA: `cb929b0f95585cdb560783e34a4203ad86690c6d`
- `app.js` — blob SHA: `847dd544b9930d40183363409114238f719237f3`

This report supersedes earlier handoff estimates for the current live snapshot where the counts differ. In particular, the 4,594 Subject inventory count is not the combined loaded Subject count.
