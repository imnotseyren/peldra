# Computing Domain-Specific Refinement — Batch 04

Date: 2026-12-23  
Repository: https://github.com/imnotseyren/peldra  
Branch: main

## Scope
Reviewed the specialist Subject families under Computer Engineering and Software Engineering. Compared the generic eight-group mappings with the ACM/IEEE-CS CE2016 computer-engineering body of knowledge and IEEE Computer Society SWEBOK Guide V4.0a.

## Findings
- Computer Engineering Subject inventory: 28 Subjects.
- Software Engineering Subject inventory: 29 Subjects.
- CE2016 distinguishes computer architecture and organization, digital design, embedded systems, circuits/electronics, computing algorithms, networks, information security, systems/project engineering, resource management, and software design as separate knowledge areas.
- SWEBOK V4.0a defines 18 software-engineering knowledge areas and explicitly distinguishes architecture, design, construction, testing, operations, maintenance, configuration management, quality, and security.
- The prior generic eight-group template did not make these specialist domains visible enough at the Subject level.

## Catalog changes
Updated exactly 7 existing Subject mappings in `core-topic-inventory.json`:
1. Computer Architecture
2. Embedded Systems
3. Digital Systems Design
4. Software Architecture
5. Software Design
6. Software Construction
7. Software Testing and Quality

Each updated Subject now has 8 discipline-specific Core Topic groups. Existing Subject IDs were preserved. No other Subject mapping was changed. No Topic-inventory entries were overwritten; the 7 updated IDs had no corresponding Topic-inventory mapping at the time of this batch.

Added 2 source records: ACM/IEEE-CS CE2016 and IEEE Computer Society SWEBOK Guide V4.0a.

## Validation
- JSON serialization and parse validation: passed.
- All 7 target Subject IDs existed before modification: passed.
- Each updated Subject has exactly 8 Core Topic groups: passed.
- Core Topic mapping count and unique-key count remained unchanged: 4613 / 4613.
- Topic-inventory collisions for the 7 target IDs: 0.
- Source records after update: 13.
- Validation type: static data/integrity checks. No browser or runtime test was performed.

## Remaining work
- Continue the domain-specific review of the remaining Computer Engineering and Software Engineering Subjects.
- Review the other computing families without applying a blanket template replacement.
- Continue the broader scientific-template and cross-disciplinary quality review.
- Expand Topic inventory only after the parent Core Topic structure has been reviewed.

## References
- ACM/IEEE-CS, Computer Engineering 2016: https://www.acm.org/binaries/content/assets/education/ce2016-final-report.pdf
- IEEE Computer Society, SWEBOK Guide V4.0a: https://www.computer.org/education/bodies-of-knowledge/software-engineering

## Commit
Catalog update commit: `66300f1e83471b8cd694c9add7fac3c35ea315e7`
