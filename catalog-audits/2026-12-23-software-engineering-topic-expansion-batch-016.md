# Software Engineering Topic Expansion — Batch 016

Date: 2026-12-23  
Repository: `imnotseyren/peldra`  
Branch: `main`

## Scope
Added Topic inventories for Software Construction, Software Testing and Quality, and Software Maintenance and Evolution.

## Changes
- Added 8 Topic groups per Subject, aligned to exact Core Topic labels.
- Added 32 Topics per Subject (96 total).
- Preserved existing Topic inventory records and Subject IDs.

## Source basis
Topic organization follows established software engineering knowledge areas:
- IEEE Computer Society, *Software Engineering Body of Knowledge (SWEBOK) V4.0a*: https://www.computer.org/education/bodies-of-knowledge/software-engineering

## Validation
Fetched and parsed the saved inventory from `main`.
- All 3 Subject entries contain 8 Topic groups each.
- All group labels match their Core Topic mappings exactly.
- All 96 entries are valid strings, with no within-group duplicate labels.
- Topic inventory now contains 97 Subject keys and 2,788 Topic records (up from 94 keys and 2,692 Topics immediately before this batch).
- Static validation only; application code unchanged, no browser/runtime test run.

## Remaining work
Continue the remaining Software Engineering Subjects and expand the wider catalog. These are initial Topic inventories, not exhaustive coverage claims.

## Exact references
- Topic inventory commit: `10d623bec380d5ce428194c3ac2442f773218c11`
- Topic inventory: https://github.com/imnotseyren/peldra/blob/main/topic-inventory.json
