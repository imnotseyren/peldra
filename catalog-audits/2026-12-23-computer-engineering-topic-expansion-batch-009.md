# Computer Engineering Topic Expansion — Batch 009

Date: 2026-12-23  
Repository: `imnotseyren/peldra`  
Branch: `main`

## Scope
Added Topic inventories for Computer Engineering Networks, Computer System-on-Chip Design, and VLSI Computer Architecture.

## Changes
- Added 8 Topic groups per Subject, using exact matching Core Topic labels.
- Added 32 Topics per Subject (96 total).
- Preserved existing Subject IDs and Topic inventory records.

## Source basis
The taxonomy is organized against established Computer Engineering curricula and relevant architecture/interconnect frameworks:
- ACM/IEEE-CS, *Computer Engineering Curricula 2016 (CE2016)*: https://www.acm.org/binaries/content/assets/education/ce2016-final-report.pdf
- ACM/IEEE-CS, *Computer Science Curricula 2023 (CS2023)*, Architecture and Organization: https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm
- IEEE 2413-2019, *Standard for an Architectural Framework for the Internet of Things* (networked-system context): https://standards.ieee.org/ieee/2413/6226/

## Validation
Fetched the saved file from `main` and parsed it as JSON.
- All 3 Subject entries contain exactly 8 Topic groups.
- Every group label exactly matches its Core Topic group.
- All 96 Topic entries are valid strings, with no within-group duplicate labels.
- Topic inventory now contains 74 Subject keys and 2,028 Topic records (up from 71 keys and 1,932 Topics).
- Static validation only; application code was unchanged, so no browser/runtime test was run.

## Remaining work
Continue the remaining Computer Engineering Subjects and expand Topic inventories across the wider catalog. These are initial inventories, not exhaustive coverage claims.

## Exact references
- Topic inventory commit: `8c0c7414bb1d430eec6181425e08a46f02fac6c6`
- Topic inventory: https://github.com/imnotseyren/peldra/blob/main/topic-inventory.json
