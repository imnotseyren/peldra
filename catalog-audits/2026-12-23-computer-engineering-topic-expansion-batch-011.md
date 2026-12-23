# Computer Engineering Topic Expansion — Batch 011

Date: 2026-12-23  
Repository: `imnotseyren/peldra`  
Branch: `main`

## Scope
Added Topic inventories for Hardware-Software Co-Design, Computer Storage Systems, and Computer Reliability Engineering.

## Changes
- Added 8 Topic groups per Subject, aligned to exact Core Topic labels.
- Added 32 Topics per Subject (96 total).
- Preserved all existing Topic inventory records and Subject IDs.

## Source basis
Topic structures follow the established Computer Engineering curriculum framework and relevant storage/reliability engineering domains:
- ACM/IEEE-CS, *Computer Engineering Curricula 2016 (CE2016)*: https://www.acm.org/binaries/content/assets/education/ce2016-final-report.pdf
- ACM/IEEE-CS, *Computer Science Curricula 2023 (CS2023)*, Architecture and Organization: https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm

## Validation
Fetched the saved inventory from `main` and parsed it as JSON.
- All 3 Subject entries contain 8 Topic groups each.
- All group labels match their Core Topic mappings exactly.
- All 96 entries are valid strings, with no within-group duplicate labels.
- Topic inventory now contains 80 Subject keys and 2,220 Topic records (up from 77 keys and 2,124 Topics).
- Static validation only; application code unchanged, no browser/runtime test run.

## Remaining work
Continue the remaining Computer Engineering Subjects and then expand Topics across the full Subject inventory. These are initial inventories, not exhaustive coverage claims.

## Exact references
- Topic inventory commit: `b5ae348000b6d857c9014ff18ad8d327f3ec59ab`
- Topic inventory: https://github.com/imnotseyren/peldra/blob/main/topic-inventory.json
