# Computer Engineering Topic Expansion — Batch 013

Date: 2026-12-23  
Repository: `imnotseyren/peldra`  
Branch: `main`

## Scope
Added Topic inventories for Computer Performance Evaluation, Computer Hardware Verification, and Processor Microarchitecture.

## Changes
- Added 8 Topic groups per Subject, aligned to exact Core Topic labels.
- Added 32 Topics per Subject (96 total).
- Preserved existing Subject IDs and Topic inventory records.

## Source basis
Topic organization follows recognized Computer Engineering and computer architecture curricula:
- ACM/IEEE-CS, *Computer Engineering Curricula 2016 (CE2016)*: https://www.acm.org/binaries/content/assets/education/ce2016-final-report.pdf
- ACM/IEEE-CS, *Computer Science Curricula 2023 (CS2023)*, Architecture and Organization: https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm

## Validation
Fetched and parsed the saved inventory from `main`.
- All 3 Subject entries contain 8 Topic groups each.
- All group labels match their Core Topic mappings exactly.
- All 96 entries are valid strings, with no within-group duplicate labels.
- Topic inventory now contains 86 Subject keys and 2,412 Topic records (up from 83 keys and 2,316 Topics).
- Static validation only; application code unchanged, no browser/runtime test run.

## Remaining work
Continue the final Computer Engineering Subjects and expand the wider Subject catalog. These are initial inventories, not exhaustive coverage claims.

## Exact references
- Topic inventory commit: `9aca390161199c957a722ce977b8f18e77a27e19`
- Topic inventory: https://github.com/imnotseyren/peldra/blob/main/topic-inventory.json
