# PELDRA System 001 — Project Handoff / Progress

Last updated: 2026-12-22
Repository: https://github.com/imnotseyren/peldra
Branch: main
Live site: https://imnotseyren.github.io/peldra/

## Current objective
Complete System 001 (Universal Knowledge Master Catalog) using the exact hierarchy:
**Core Subject → Subject → Core Topics → Topic → Lessons**.
The active phase is Core Topic coverage for every Subject. Do not move to full Topic/Lesson expansion until Core Topic coverage is complete and audited.

## Non-negotiable requirements
- Maximize meaningful, academically defensible coverage. No arbitrary fixed number of Core Topics per Subject.
- Do not pad with near-synonyms, duplicates, unrelated content, or generic catch-all topics.
- Include distinct recognized subfields, methods, theoretical areas, applied areas, professional areas, and emerging fields where relevant.
- Preserve stable Subject IDs and exact parent-child relationships.
- Keep the separate-screen navigation at every hierarchy level.
- Preserve existing catalog content and lesson structures.
- Do not run tests or manual test flows until all planned systems and integrations are complete. Static inspection and data-integrity audits are allowed.
- Complete and integrate Systems 001–004 before adding SERYEN AI.
- User expects complete implementation, not plans or fragments.

## Repository-derived status
A fresh ID-aware reconstruction from data.json, subject-inventory.json, core-topic-inventory.json, and the app.js loader established 4,694 combined Subjects across 160 Core Subjects.
Before the 2026-12-22 work, the actual repository had 455 Subject IDs covered by Core Topic inventory and 4,239 uncovered. An older chat note said 4,269 remaining; that count was stale by 30. Use repository-derived counts, not stale chat figures.
Current Core Topic inventory:
- Covered Subject IDs: 600
- Core Topic groups: 4616
- Remaining Subjects, using the 4,694 inventory total: 4094
- Current core-topic-inventory.json blob SHA: 6208e7c5a10641fa674258ec0b0c9194eb372346
- Latest known expansion commit: c069af63f06c69172feb9a0216a14ee3f4ba707f
- First expansion commit: f5419e56481bd906fdd077d4657546df8172541e

A static cross-file audit found one Core Topic key that did not match the reconstructed Subject IDs in that audit. Reconcile this apparent orphan before treating the inventory as integrity-clean; concurrent updates may have caused a mixed snapshot. Thus 649 keys exist, 4,045 Subjects have no key, and 1 key needs reconciliation (effective clean coverage may be 648 until resolved).

Counts are inventory counts, not a claim of end-to-end completion or quality approval.

## Completed work in this session
Batch 1, commit f5419e56481bd906fdd077d4657546df8172541e:
- Added Core Topic groups for 36 Subjects in advanced mathematics, physics, chemistry, biology, Earth and space science.
- Added 417 Core Topic groups.

Batch 2, commit c069af63f06c69172feb9a0216a14ee3f4ba707f:
- Added Core Topic groups for 54 Subjects in computing, IT, AI, software engineering, computer/electrical/electronics/mechanical/civil/chemical/aerospace/biomedical/industrial/systems engineering, robotics, cybersecurity, data science, networking, cloud, operating systems, distributed systems, quantum computing, energy, optical and environmental engineering.
- Added 671 Core Topic groups.

Total documented in this session's authored batches: 110 Subjects and 1,353 Core Topic groups. The live repository currently has 649 covered Subjects; an intervening repository update accounts for additional coverage beyond the documented batches.

## Additional work completed on 2026-12-22
Batch 3, commit d0af88ee7705596c582a63ac8e9da0e20fb50784:
- Added Core Topic groups for 20 Subjects across parasitology, entomology, mycology, limnology, glaciology, volcanology, seismology, biogeochemistry, medicine, nursing, public health, nutrition/pharmacy, anatomy/histology, physiology, pathology, pharmacology, medical microbiology, clinical immunology/allergy, medical genetics, and neurology.
- Added 265 Core Topic groups.

## Foundational research references
Use these as cross-checks, not as the only sources:
- UNESCO ISCED-F detailed field descriptions: https://www.uis.unesco.org/sites/default/files/medias/fichiers/2025/04/international-standard-classification-of-education-fields-of-education-and-training-2013-detailed-field-descriptions-2015-en.pdf
- UNESCO ISCED overview: https://www.uis.unesco.org/en/methods-and-tools/isced
- UN Statistics Division record for OECD FORD: https://unstats.un.org/unsd/classifications/Family/Detail/1039
- OECD FORD field list reference: https://ris3.gov.cz/monitoring/domeny-specializace-ris3/obory-is-vavai/vedni-obory-oecd-ford
- OECD FORD includes six broad domains and 42 subfields, with narrower fields designed to accommodate emerging areas.
- UNESCO ISCED-F includes detailed education fields and inclusion/exclusion boundaries; use these to avoid misclassification.
- Also consult discipline-specific academies, professional societies, universities, standards bodies, and research taxonomies for each specialist domain. Never claim a single taxonomy is exhaustive.

## Data architecture
- data.json: base catalog, 160 Core Subjects, 101 initial Subjects, existing Topics/Lessons.
- subject-inventory.json: supplemental Subject names keyed by Core Subject ID.
- core-topic-inventory.json: supplemental Core Topic group names keyed by stable Subject ID.
- app.js: loads all three JSON files and merges supplemental Subjects/Core Topics.
- Supplemental Subject ID format: subject-${core.id}-${slug}
- Base Subject IDs must remain unchanged (e.g. mathematics, physics, computer-science).
- Core Topic inventory values are arrays of Core Topic group-name strings.

## Loader details
app.js loadCatalog() fetches data.json, subject-inventory.json, and core-topic-inventory.json. It merges supplemental Subjects by parent Core Subject ID, then attaches Core Topic group names by exact stable Subject ID. Generated Core Topic IDs use the Subject ID and Core Topic slug. Do not casually change the schema.

## Next steps
1. Fetch the latest repository files before every edit; use latest blob SHA and resolve any concurrent-write conflicts by fetching again.
2. Continue Core Topic expansion for the remaining 4094 Subject IDs in domain-specific batches.
3. Generate supplemental Subject IDs exactly as the loader does; preserve base IDs.
4. Cross-check each domain against appropriate taxonomies and authoritative professional/discipline references. Use UNESCO ISCED-F and OECD FORD plus domain-specific references.
5. Update this handoff after each substantial batch with counts, commit SHAs, and sources.
6. Run static integrity audits for invalid Subject IDs, missing Subjects, duplicates, empty groups, and coverage counts; do not run tests.
7. After Core Topic coverage is complete and audited, expand each Core Topic into relevant Topics and each Topic into multiple meaningful Lessons as needed.
8. Ensure each hierarchy level opens in its own distinct screen with correct navigation and breadcrumbs/back behavior.
9. Do not declare System 001 complete until Subjects, Core Topics, Topics, and Lessons are comprehensively populated and integrated.

## Continuity instruction
In a new conversation, read this file first, then fetch the latest core-topic-inventory.json and subject-inventory.json from the repository. Continue from the live repository state, not stale chat counts. The user explicitly requested this handoff so another conversation can resume accurately.
