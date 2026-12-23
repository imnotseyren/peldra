# Computer Engineering Topic Expansion — Batch 010

Date: 2026-12-23  
Repository: `imnotseyren/peldra`  
Branch: `main`

## Scope
Added Topic inventories for Parallel Computer Architecture, High-Performance Computing Systems, and Edge Computing Hardware.

## Changes
- Added 8 Topic groups per Subject, aligned to exact Core Topic group labels.
- Added 32 Topics per Subject (96 total).
- Preserved all prior Topic inventory records and Subject IDs.

## Source basis
Topic organization follows the Computer Engineering and computer architecture curriculum frameworks used in prior batches:
- ACM/IEEE-CS, *Computer Engineering Curricula 2016 (CE2016)*: https://www.acm.org/binaries/content/assets/education/ce2016-final-report.pdf
- ACM/IEEE-CS, *Computer Science Curricula 2023 (CS2023)*, Architecture and Organization: https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm

## Validation
Fetched and parsed the saved inventory from `main`.
- All 3 Subject entries contain 8 Topic groups each.
- All Topic group labels match the Core Topic mappings exactly.
- All 96 Topic entries are valid strings, with no within-group duplicate labels.
- Topic inventory now contains 77 Subject keys and 2,124 Topic records (up from 74 keys and 2,028 Topics).
- Static validation only; no application code changed and no browser/runtime test was run.

## Remaining work
Continue the remaining Computer Engineering Subjects and expand the wider Subject catalog. These initial Topic inventories are not exhaustive coverage claims.

## Exact references
- Topic inventory commit: `75ee81119e991ac51cfe3d37b09bd5b973542546`
- Topic inventory: https://github.com/imnotseyren/peldra/blob/main/topic-inventory.json
