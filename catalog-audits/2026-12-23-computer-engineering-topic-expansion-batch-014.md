# Computer Engineering Topic Expansion — Batch 014

Date: 2026-12-23  
Repository: `imnotseyren/peldra`  
Branch: `main`

## Scope
Completed the initial Topic inventory pass for the final four Computer Engineering Subjects:
- Memory System Design
- Hardware Description Languages
- FPGA System Design
- Computer Hardware Prototyping

## Changes
- Added 8 Topic groups per Subject, aligned to exact Core Topic labels.
- Added 32 Topics per Subject (128 total).
- Preserved existing Topic inventory records and Subject IDs.

## Source basis
Topic organization follows the established Computer Engineering curriculum framework:
- ACM/IEEE-CS, *Computer Engineering Curricula 2016 (CE2016)*: https://www.acm.org/binaries/content/assets/education/ce2016-final-report.pdf
- ACM/IEEE-CS, *Computer Science Curricula 2023 (CS2023)*, Architecture and Organization: https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm

## Validation
Fetched and parsed the saved inventory from `main`.
- All 4 Subject entries contain 8 Topic groups each.
- All group labels match their Core Topic mappings exactly.
- All 128 entries are valid strings, with no within-group duplicate labels.
- Topic inventory now contains 90 Subject keys and 2,540 Topic records (up from 86 keys and 2,412 Topics).
- Static validation only; application code unchanged, no browser/runtime test run.

## Domain checkpoint
The initial Topic expansion now covers all 28 Subjects under the Computer Engineering Core Subject. This means all 28 have Topic entries structurally aligned with their current Core Topic groups; it does not mean the Topic lists are exhaustive or fully quality-audited.

## Remaining work
Continue the remaining catalog domains, review Core Topic quality across disciplines, and deepen Topic coverage where needed. Then develop Lessons beneath Topics and implement catalog audits/integration.

## Exact references
- Topic inventory commit: `97c1e631f986ef110bbc845fc1a227dfe34cfeb5`
- Topic inventory: https://github.com/imnotseyren/peldra/blob/main/topic-inventory.json
