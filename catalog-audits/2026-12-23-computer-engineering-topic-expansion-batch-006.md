# Computer Engineering Topic Expansion — Batch 006

Date: 2026-12-23  
Repository: `imnotseyren/peldra`  
Branch: `main`

## Scope
Added the first subject-specific Topic layer for three Computer Engineering Subjects:
- Computer Architecture
- Embedded Systems
- Digital Systems Design

## Changes
- Added 8 Topic groups beneath each Subject ID, using the exact corresponding Core Topic group labels.
- Added 4 distinct Topics per group: 32 per Subject, 96 Topics total.
- Preserved all existing Topic inventory records and Subject IDs.
- Updated the inventory coverage description to clarify that the inventory is incrementally expanded and that structural counts do not establish academic completeness.

## Source basis
The Topic breakdowns were organized against established Computer Engineering and computing curriculum frameworks:
- ACM/IEEE-CS, *Computer Engineering Curricula 2016 (CE2016)*: https://www.acm.org/binaries/content/assets/education/ce2016-final-report.pdf
- ACM/IEEE-CS, *Computer Science Curricula 2023 (CS2023)*, including Architecture and Organization: https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm

These frameworks provide disciplinary structure; this batch is an initial Topic expansion, not a claim that each Subject is exhaustive.

## Validation
Post-write file was fetched again from `main` and parsed as JSON.
- Topic inventory Subject keys: 65 (previously 62).
- Topic records: 1,740 (previously 1,644).
- All 3 target Subjects contain exactly 8 Topic groups.
- Every Topic group label exactly matches its corresponding Core Topic label.
- All 96 Topic entries are non-empty strings.
- No within-group duplicate Topic labels were found.
- Existing Topic records were retained.
- Static validation only; no browser/runtime test was needed because application code was unchanged.

## Remaining work
- Continue the Computer Engineering Topic inventory in bounded batches.
- Continue source-backed Core Topic quality review across the remaining disciplines.
- Expand Topics across the full Subject inventory, then develop Lessons beneath Topics.
- Continue checking cross-group duplication, coverage gaps, and discipline-specific scope. Do not use fixed quotas as a substitute for completeness review.

## Exact references
- Topic inventory commit: `1723d31997fe5964dcf9c2130003b9fdd59ebf91`
- Topic inventory: https://github.com/imnotseyren/peldra/blob/main/topic-inventory.json
