# Software Engineering Topic Expansion — Batch 019

Date: 2026-12-23  
Repository: `imnotseyren/peldra`  
Branch: `main`

## Scope
Added Topic inventories for Object-Oriented Software Engineering, Component-Based Software Engineering, and Software Product Lines.

## Changes
- Added 8 Topic groups per Subject, aligned to exact Core Topic labels.
- Added 32 Topics per Subject (96 total).
- Preserved existing Topic inventory records and Subject IDs.

## Source basis
Topic organization follows established software engineering knowledge and software design disciplines:
- IEEE Computer Society, *Software Engineering Body of Knowledge (SWEBOK) V4.0a*: https://www.computer.org/education/bodies-of-knowledge/software-engineering
- ACM/IEEE-CS, *Computer Science Curricula 2023 (CS2023)*: https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm

## Validation
Fetched and parsed the saved inventory from `main`.
- All 3 Subject entries contain 8 Topic groups each.
- All group labels match their Core Topic mappings exactly.
- All 96 entries are valid strings, with no within-group duplicate labels.
- Topic inventory now contains 106 Subject keys and 3,076 Topic records (up from 103 keys and 2,980 Topics).
- Static validation only; application code unchanged, no browser/runtime test run.

## Remaining work
Continue Software Engineering and the wider catalog. These are initial Topic inventories, not exhaustive coverage claims.

## Exact references
- Topic inventory commit: `93a10608fd677be0f1eae455c117b7fc4f3d94e4`
- Topic inventory: https://github.com/imnotseyren/peldra/blob/main/topic-inventory.json
