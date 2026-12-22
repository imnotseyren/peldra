# PELDRA System 001 — Core Topic Expansion Progress

Last updated: 2026-12-22

## Repository
- Repository: https://github.com/imnotseyren/peldra
- Branch: main
- Main working inventory: `core-topic-inventory.json`
- Subject source inventory: `subject-inventory.json`
- Base catalog: `data.json`

## Required hierarchy
Core Subject → Subject → Core Topics → Topic → Lessons.

Do not skip levels. Each Subject needs its own relevant Core Topic groups. There is no fixed number of Core Topics per Subject: add all distinct, meaningful groups required for that field. Do not pad with synonyms or generic filler. Complete and audit Core Topics before expanding the next hierarchy level into Topics and Lessons.

## Current static audit
- Core Subjects: 160
- Total Subjects across the merged catalog: 4694
- Subjects with Core Topics already present in base data or the Core Topic inventory: 734
- Subjects still needing Core Topics: 3960
- Subject keys in `core-topic-inventory.json`: 649
- Core Topic groups stored in `core-topic-inventory.json`: 5177

Important correction: the earlier figure of 4,269 remaining was based on counting the separate Core Topic inventory without fully accounting for Core Topics already embedded in `data.json`. The current merged audit checks both sources and is the better progress figure. Use the fresh audit above as the baseline in future conversations.

## Work completed in this session
1. Expanded 30 mathematics and formal-sciences Subjects with 351 Core Topic groups.
   - Commit: `b512b7bdb284ca4436aa0cdbbe3980331c5862d8`
2. Cross-checked and reconciled the separate inventory against the base catalog. Some Subjects already had Core Topics in `data.json`; do not count them as missing or overwrite their existing hierarchy.
3. Expanded 30 natural-sciences Subjects with 371 Core Topic groups, including immunology, neuroscience, physiology, anatomy, biochemistry, biophysics, bioinformatics, biotechnology, botany, zoology, marine biology, paleontology, conservation biology, and specialist physics and chemistry fields.
   - Commit: `d7f49a4fb1340fd67a0615efa10969397817a6b0`
4. Total new work from the two successful expansion batches: 60 Subjects and 722 Core Topic groups.

## Research and taxonomy cross-checks
Use these as cross-checks, not as rigid limits on PELDRA's catalog:
- UNESCO Institute for Statistics — ISCED: https://www.uis.unesco.org/en/methods-and-tools/isced
- OECD Frascati Manual 2015, Fields of R&D: https://www.oecd.org/content/dam/oecd/en/publications/reports/2015/10/frascati-manual-2015_g1g57dcb/9789264239012-en.pdf
- NSF NCSES 2020 Survey of Earned Doctorates discipline taxonomy: https://ncses.nsf.gov/pubs/nsf22300/assets/technical-notes/tables/nsf22300-taba-005.pdf
- National Academies / NCBI Bookshelf, Taxonomy of Fields and Their Subfields: https://www.ncbi.nlm.nih.gov/sites/books/NBK43464/
- Swiss National Science Foundation research discipline classification: https://www.snf.ch/en/researchinfrastructure/research-disciplines
- Mathematics Subject Classification 2020: https://msc2020.org/

## Next work
1. Fetch the latest `subject-inventory.json`, `core-topic-inventory.json`, and `data.json` from `main` before editing.
2. Recompute missing Subjects by combining base `subject.coreTopics` and separate inventory keys using the exact IDs generated in `app.js`: `subject-${core.id}-${slug}`. Do not use a simple slug without the parent Core Subject ID.
3. Continue field-by-field batches, starting with the remaining Natural Sciences Subjects (Parasitology, Entomology, Mycology, Limnology, Glaciology, Volcanology, Seismology, Biogeochemistry), then proceed across all other Core Subjects.
4. For each Subject, curate enough distinct Core Topic groups for its actual scope. Counts will vary by discipline; no arbitrary six-group cap.
5. Audit IDs, duplicates, subject coverage, and relevance after each batch. Preserve existing data and avoid replacing the full catalog unnecessarily.
6. Only after Core Topics are comprehensively covered and audited, expand Topics under every Core Topic, then multiple Lessons under each Topic as needed.
7. Preserve separate-screen navigation for each hierarchy level.
8. Do not run tests until all planned components and integrations are complete. Static inspection and inventory audits are allowed; no tests were run during this work.
9. Add SERYEN AI only after PELDRA systems 001–004 are complete.

## Continuity instruction
A future conversation continuing PELDRA should read this file first, then fetch the latest repository files and recalculate the audit. Treat GitHub as the persistent source of truth for code and project progress. Do not assume this log's counts remain current after later commits.
