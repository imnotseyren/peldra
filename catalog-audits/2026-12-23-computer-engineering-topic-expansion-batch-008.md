# Computer Engineering Topic Expansion — Batch 008

Date: 2026-12-23  
Repository: `imnotseyren/peldra`  
Branch: `main`

## Scope
Added Topic inventories for Internet of Things Engineering, Real-Time Computing Systems, and Computer Systems Integration.

## Changes
- Added 8 Topic groups per Subject, using exact matching Core Topic labels.
- Added 32 Topics per Subject (96 total).
- Preserved existing Topic inventory entries and IDs.

## Source basis
The taxonomy is organized against established Computer Engineering curricula and real-time systems references:
- ACM/IEEE-CS, *Computer Engineering Curricula 2016 (CE2016)*: https://www.acm.org/binaries/content/assets/education/ce2016-final-report.pdf
- NASA, *Real-Time Operating Systems 101*: https://www.nasa.gov/wp-content/uploads/2016/10/482489main_4100_-_rtos_101.pdf
- IEEE 2413-2019, *Standard for an Architectural Framework for the Internet of Things*: https://standards.ieee.org/ieee/2413/6226/

## Validation
The saved `topic-inventory.json` was fetched from `main` and parsed.
- All 3 Subject entries contain exactly 8 Topic groups.
- Every Topic group label exactly matches its Core Topic group.
- All 96 entries are valid strings, with no within-group duplicate labels.
- Topic inventory now contains 71 Subject keys and 1,932 Topic records (up from 68 keys and 1,836 Topics).
- Static validation only; no application code changed and no browser/runtime test was run.

## Remaining work
Continue the remaining Computer Engineering Subjects, then expand Topic inventories across the wider Subject catalog. Continue source-backed review; these are initial inventories, not exhaustive coverage claims.

## Exact references
- Topic inventory commit: `e691116b803f0a340c239cf4516cdd20d6d94a59`
- Topic inventory: https://github.com/imnotseyren/peldra/blob/main/topic-inventory.json
