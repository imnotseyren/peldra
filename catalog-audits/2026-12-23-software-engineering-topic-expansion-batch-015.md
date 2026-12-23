# Software Engineering Topic Expansion — Batch 015

Date: 2026-12-23  
Repository: `imnotseyren/peldra`  
Branch: `main`

## Scope
Started the Software Engineering Topic inventory with:
- Software Requirements Engineering
- Software Architecture
- Software Design

## Changes
- Added 8 Topic groups per Subject, aligned to exact Core Topic labels.
- Added 32 Topics per Subject (96 total).
- Preserved all existing Topic inventory records and Subject IDs.

## Source basis
Topic organization follows recognized software engineering knowledge and architecture frameworks:
- IEEE Computer Society, *Software Engineering Body of Knowledge (SWEBOK) V4.0a*: https://www.computer.org/education/bodies-of-knowledge/software-engineering
- ISO/IEC/IEEE 42010, *Architecture Description*: https://www.iso.org/standard/74393.html

## Validation
Fetched and parsed the saved inventory from `main`.
- All 3 Subject entries contain 8 Topic groups each.
- All group labels match their Core Topic mappings exactly.
- All 96 entries are valid strings, with no within-group duplicate labels.
- Topic inventory now contains 93 Subject keys and 2,636 Topic records (up from 90 keys and 2,540 Topics).
- Static validation only; application code unchanged, no browser/runtime test run.

## Remaining work
Continue Software Engineering and the wider catalog. These are initial Topic inventories, not exhaustive coverage claims.

## Exact references
- Topic inventory commit: `2e721a8ebe4533fd571130b8c0f602f951a517f2`
- Topic inventory: https://github.com/imnotseyren/peldra/blob/main/topic-inventory.json
