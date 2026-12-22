# PELDRA System 001 — Core Topic Expansion Progress

Last updated: 2026-12-22

## Repository
- Repository: https://github.com/imnotseyren/peldra
- Branch: main
- Main working inventory: `core-topic-inventory.json`
- Subject source inventory: `subject-inventory.json`
- Base catalog: `data.json`

## Required hierarchy and quality standard
Core Subject → Subject → Core Topics → Topic → Lessons.
Do not skip levels. Every Subject needs all relevant, distinct, meaningful Core Topic groups. There is no fixed number of Core Topics per Subject. Avoid padding with synonyms or generic filler. Complete and audit Core Topics before expanding Topics and Lessons. Preserve separate-screen navigation at every level. No tests until all planned components and integrations are complete; static inspections and inventory audits are allowed.

## Latest merged static audit
- Core Subjects in base catalog: 160
- Total Subjects across merged catalog: 4695
- Subjects with Core Topics present in base data or separate inventory: 1100
- Subjects still needing Core Topics: 3595
- Keys in separate Core Topic inventory: 1017
- Core Topic groups in separate inventory: 9597
- Remaining counts by Core Subject: Arts, Design and Creative Practice: 15; Business, Management and Finance: 19; Law, Governance and Public Service: 8; Education and Research: 14; Environment, Agriculture and Food Systems: 33; Architecture and the Built Environment: 39; Sports and Human Movement: 35; Astronomy and Space Science: 27; Astrophysics: 23; Planetary Science: 24; Earth Science: 24; Geology: 24; Geophysics: 23; Meteorology: 23; Climatology: 23; Oceanography: 23; Hydrology: 22; Ecology: 24; Evolutionary Biology: 27; Genetics: 24; Molecular Biology: 23; Cell Biology: 24; Microbiology: 24; Climate Science: 1; Renewable Energy: 26; Energy Systems: 26; Materials Science: 27; Nanotechnology: 25; Chemical Engineering: 27; Civil Engineering: 28; Mechanical Engineering: 28; Electrical Engineering: 30; Electronics Engineering: 25; Computer Engineering: 28; Aerospace Engineering: 26; Biomedical Engineering: 25; Industrial Engineering: 25; Systems Engineering: 28; Mechatronics: 28; Control Engineering: 29; Manufacturing Engineering: 30; Software Engineering: 29; Information Technology: 29; Information Systems: 28; Cybersecurity: 26; Data Science: 25; Artificial Intelligence: 25; Machine Learning: 26; Human-Computer Interaction: 29; Computer Graphics: 28; Game Development: 29; Web Development: 28; Mobile Computing: 25; Cloud Computing: 28; Computer Networks: 28; Database Systems: 29; Algorithms and Complexity: 29; Discrete Mathematics: 28; Applied Mathematics: 28; Pure Mathematics: 26; Mathematical Logic: 25; Operations Research: 29; Actuarial Science: 26; Econometrics: 26; Quantitative Finance: 26; Accounting: 26; Auditing: 26; Taxation: 26; Corporate Finance: 26; Banking: 26; Economics: 24; Development Economics: 26; International Economics: 26; Public Economics: 26; Marketing: 29; Human Resource Management: 27; Operations Management: 26; Supply Chain Management: 29; Entrepreneurship: 28; Business Analytics: 27; Project Management: 30; Public Administration: 26; Public Policy: 26; Political Science: 27; International Relations: 26; Diplomacy: 26; Peace and Conflict Studies: 26; Security Studies: 26; Criminology: 26; Criminal Justice: 26; Legal Studies: 28; Constitutional Law: 24; International Law: 26; Human Rights Studies: 27; Sociology: 27; Anthropology: 26; Archaeology: 27; Psychology: 26; Cognitive Science: 27; Behavioral Science: 25; Linguistics: 25; Applied Linguistics: 26; Literature: 29; Comparative Literature: 22; Creative Writing: 26; Communication Studies: 27; Journalism: 27; Media Studies: 27; Film Studies: 26; Library and Information Science: 28; Education Studies: 26; Curriculum and Instruction: 27; Educational Psychology: 25; Special Education: 26; Educational Technology: 26; Assessment and Measurement: 27; Research Methods: 29; Statistics: 27; Philosophy: 25; Ethics: 30; Logic: 29; Religious Studies: 30; Theology: 30; Cultural Studies: 28; Gender Studies: 28; Area Studies: 29; History: 25; World History: 27; Ancient History: 26; Modern History: 27; Art History: 25; Fine Arts: 30; Visual Arts: 29; Graphic Design: 28; Industrial Design: 28; Interior Design: 28; Fashion Design: 29

The audit checks both `data.json` Subject-level `coreTopics` and `core-topic-inventory.json`, using exact generated IDs `subject-${core.id}-${slug}` for supplementary Subjects. Recalculate after each batch. Inventory keys can include subjects that already have embedded base topics, so do not equate inventory key count with covered subject count.

## Work completed in the latest continuation
- Clinical and allied health expansion: 22 Subjects / 261 Core Topic groups — commit `33cb2efaad72c3b9e90a15ed6cc4e7b189bae553`.
- Remaining health and social science completion batch: 34 Subjects / 407 groups — commit `616ade27b7ccc2eb5e91f8e4b525283122702b97`.
- Humanities, history, philosophy and linguistics: 35 Subjects / 420 groups — commit `bd93e4823e95e866a87222708134f271beaf0332`.
- Language, media and communication: 30 Subjects / 356 groups — commit `f5e52cc9199ab0368d998b680d8547d7e294f16d`.
- Further humanities and philosophy: 13 Subjects / 159 groups — commit `aa1db026809a29ce9ebe47a03b87d4e1908c018f`.
- Remaining humanities and communication: 19 Subjects / 228 groups — commit `8fb622ae81dd8a4461934cfa082c0d7eb4a78bd2`.
- Visual arts, music and theatre: 20 Subjects / 240 groups — commit `2a59249cc73c38c5e40a19f962315ae45fc19e75`.
- Design, media, arts and business strategy: 20 Subjects / 240 groups — commit `058bf101ed388093aecd12339c4804f8df0318aa`.
- Business, accounting, marketing and service management: 15 Subjects / 180 groups — commit `fa8e51a6a225065f6d634cde41c8ec326eddc98e`.
- Law and governance: 16 Subjects / 192 groups — commit `20d340371c21cd9a4d0c3c03a1b6bd7a57bea29a`.
- Education and public governance: 21 Subjects / 252 groups — commit `a33e903f069085851b7b9544d2a84dd144ee5e1d`.
- Public governance, finance regulation and technology law: 21 Subjects / 252 groups — commit `acade2d869eed2e68c6d8fff96234e9822940f4e`.
- Education research and learning sciences: 17 Subjects / 204 groups — commit `5678630884b84986d0d0fb6d958a474c73f83c33`.
- Agriculture and food systems: 20 Subjects / 240 groups — commit `f723e45db87bff1b1b77cdb970694caff6cabd9f`.

Earlier batches remain recorded in Git history and this file's prior revision.

## Research and taxonomy cross-checks
Use these as cross-checks, not as rigid limits:
- UNESCO Institute for Statistics — ISCED: https://uis.unesco.org/en/methods-and-tools/isced
- OECD Frascati Manual 2015, Fields of R&D: https://www.oecd.org/content/dam/oecd/en/publications/reports/2015/10/frascati-manual-2015_g1g57dcb/9789264239012-en.pdf
- NSF NCSES Survey of Earned Doctorates discipline taxonomy: https://ncses.nsf.gov/pubs/nsf22300/assets/technical-notes/tables/nsf22300-taba-005.pdf
- National Academies / NCBI Bookshelf, Taxonomy of Fields and Their Subfields: https://www.ncbi.nlm.nih.gov/sites/books/NBK43464/
- Swiss National Science Foundation research discipline classification: https://www.snf.ch/en/researchinfrastructure/research-disciplines
- Mathematics Subject Classification 2020: https://msc2020.org/

## Next steps
1. Fetch latest `subject-inventory.json`, `core-topic-inventory.json`, and `data.json` before editing.
2. Recompute missing Subjects using both base embedded topics and supplementary inventory.
3. Continue with remaining Subjects by field. Prioritize remaining art/design, business/finance, law/public administration, education/research, environment/agriculture/food, architecture/built environment, sports/human movement, then remaining natural science specialist Core Subjects.
4. Curate discipline-specific breadth; no fixed count; audit duplicates and IDs after every batch.
5. After all Core Topics are sufficiently comprehensive and audited, expand Topics under every Core Topic, then multiple meaningful Lessons under each Topic.
6. Preserve separate-screen navigation at each hierarchy level.
7. Do not run tests until all planned components and integrations are complete.
8. Add SERYEN AI only after PELDRA systems 001–004 are complete.

## Continuity instruction
A future conversation continuing PELDRA should read this file first, then fetch the latest repository files and recalculate the audit. GitHub is the persistent source of truth. Counts in this log are snapshots, not immutable facts.
