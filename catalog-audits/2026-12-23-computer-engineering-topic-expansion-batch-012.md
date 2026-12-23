# Computer Engineering Topic Expansion — Batch 012

Date: 2026-12-23  
Repository: `imnotseyren/peldra`  
Branch: `main`

## Scope
Added Topic inventories for Reconfigurable Computing, Quantum Computer Engineering, and Computer Interconnects.

## Changes
- Added 8 Topic groups per Subject, aligned to exact Core Topic labels.
- Added 32 Topics per Subject (96 total).
- Preserved existing Subject IDs and Topic inventory records.

## Source basis
Topic organization follows the established Computer Engineering curriculum and architecture frameworks:
- ACM/IEEE-CS, *Computer Engineering Curricula 2016 (CE2016)*: https://www.acm.org/binaries/content/assets/education/ce2016-final-report.pdf
- ACM/IEEE-CS, *Computer Science Curricula 2023 (CS2023)*, Architecture and Organization: https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm

The quantum engineering outline is a high-level disciplinary map; specialized subareas still require dedicated source-backed refinement.

## Validation
Fetched and parsed the saved inventory from `main`.
- All 3 Subject entries contain 8 Topic groups each.
- All group labels match the Core Topic mappings exactly.
- All 96 entries are valid strings, with no within-group duplicate labels.
- Topic inventory now contains 83 Subject keys and 2,316 Topic records (up from 80 keys and 2,220 Topics).
- Static validation only; application code unchanged, no browser/runtime test run.

## Remaining work
Continue the remaining Computer Engineering Subjects and expand the wider Subject catalog. These are initial inventories, not exhaustive coverage claims.

## Exact references
- Topic inventory commit: `f9486e176f17387be14fbc38ca07d6d2bd7e645d`
- Topic inventory: https://github.com/imnotseyren/peldra/blob/main/topic-inventory.json
