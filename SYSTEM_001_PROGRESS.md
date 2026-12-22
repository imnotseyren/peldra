# PELDRA System 001 — Implementation Progress

Last updated: 2026-12-22  
Repository: https://github.com/imnotseyren/peldra  
Branch: `main`

## Scope and mandatory hierarchy

System 001 is the Universal Knowledge Master Catalog. Preserve this hierarchy exactly:

**Core Subject → Subject → Core Topics → Topic → Lessons**

Each level must have its own separate navigation screen in the app. Do not skip levels, collapse levels into one, or substitute accordions for the requested separate screens.

The goal is broad, useful coverage for learners generally—not a personal-only catalog. Avoid arbitrary caps. Core Topic counts must follow the actual scope of each Subject: include all meaningful distinct areas, subfields, methods, applications, and relevant interdisciplinary connections. Do not pad lists with synonyms or irrelevant entries.

## Current repository state

Static inspection of `data.json`, `subject-inventory.json`, and `core-topic-inventory.json` on 2026-12-22 produced:

- Core Subjects: **160**
- Combined unique Subjects: **4694**
- Subjects with at least one Core Topic group: **734**
- Subjects still without Core Topics: **3960**
- Core Topic groups already embedded in `data.json`: **284**
- Core Topic groups in `core-topic-inventory.json`: **5177**
- Combined Core Topic groups: **5461**
- Invalid Subject IDs in supplemental Core Topic inventory: **1**
- Subjects with duplicate Core Topic names within their supplemental list: **0**

Important count correction: the previously discussed **4,269** remaining figure was based on an earlier snapshot. The current repository contains 4,694 unique Subjects, and some Subjects already have Core Topics embedded in `data.json` or added in later inventory commits. After the work in this update, the current remaining count is **3960**, not 4,269. Recalculate from the live repository files before every future batch; do not rely on stale chat counts.

## Work completed in this continuation

Added curated Core Topic inventories for:

1. **Sustainability Studies** — 25 Subjects, 256 Core Topic groups.
2. **Climate Science** — 29 Subjects, 296 Core Topic groups.

Total added in this continuation: **54 Subjects and 552 Core Topic groups**.

Commits:
- Sustainability batch: `9378297abff4c8e757d075a9b458ed4ea5da04e2`
- Climate science batch: `d6d416085a941b4ccec04d0bd7653fe41decdaf6`

The new entries are keyed by the app's stable Subject ID convention:
`subject-<core-subject-id>-<lowercase-subject-slug>`.

## Source frameworks to use for ongoing coverage

Use these as cross-checking frameworks, not as an artificial cap on the catalog:

- UNESCO Institute for Statistics, ISCED and ISCED-F: https://www.uis.unesco.org/en/methods-and-tools/isced
- UNESCO/UNEVOC summary of ISCED-F 2013 fields: https://connect.unevoc.unesco.org/home/%2BTVETipedia%2BGlossary/lang%3Den/show%3Dterm/lang%3Den/term%3DISCED%2BFields%2Bof%2BEducation%2Band%2BTraining%2B2013
- OECD, Frascati Manual 2015: https://www.oecd.org/en/publications/frascati-manual-2015_9789264239012-en.html
- United Nations Statistics Division classification entry for OECD Fields of Research and Development: https://unstats.un.org/unsd/classifications/Family/Detail/1039
- Detailed ISCED-F field descriptions (useful for boundaries and avoiding misclassification): https://www.cbs.nl/-/media/cbs/onze-diensten/methoden/classificaties/documents/2024/iscedf2013_detailed_field_descriptions.pdf

ISCED-F organizes education fields at broad, narrow, and detailed levels; OECD FORD organizes research into broad fields and subfields. Combine these with discipline-specific professional bodies, university department taxonomies, scholarly society scopes, standards bodies, and authoritative reference works when developing each domain. Do not claim to have checked every source on the internet; document the sources actually consulted for each batch.

## Next work

1. Continue adding Core Topics for all remaining Subjects, recalculating the uncovered count from current repository files each time.
2. Work in coherent domain batches. Start next with the remaining subjects under other Core Subjects after Climate Science; inspect the actual next uncovered Subject IDs and names first.
3. Tailor Core Topics to the specific Subject. Prefer meaningful coverage across foundations, theory, subfields, methods, evidence/data, applications, professional practice, and emerging areas where appropriate.
4. Audit IDs, duplicate names, coverage, and relevance after each batch using static inspection only.
5. Do not start comprehensive Topic expansion until Subject-level Core Topic coverage has been completed and audited.
6. After Core Topics, expand every Core Topic into relevant Topics; then expand Topics into multiple meaningful Lessons as needed.
7. Preserve existing lesson content and all previously approved UI behavior. Separate screen navigation remains mandatory at every hierarchy level.

## Testing rule

**Do not run tests, test suites, or manual app verification until all planned components are implemented and integrated.** Static source/data inspection is allowed during development. Clearly report that tests have not been run.
