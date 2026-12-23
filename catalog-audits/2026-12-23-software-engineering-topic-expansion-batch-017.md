# Software Engineering Topic Expansion — Batch 017

Date: 2026-12-23  
Repository: `imnotseyren/peldra`  
Branch: `main`

## Scope
Added Topic inventories for DevOps and Software Delivery, Secure Software Engineering, and Software Project Management.

## Changes
- Added 8 Topic groups per Subject, aligned to exact Core Topic labels.
- Added 32 Topics per Subject (96 total).
- Preserved existing Topic inventory records and Subject IDs.

## Source basis
Topic organization follows established software engineering knowledge and secure-development guidance:
- IEEE Computer Society, *Software Engineering Body of Knowledge (SWEBOK) V4.0a*: https://www.computer.org/education/bodies-of-knowledge/software-engineering
- NIST SP 800-218, *Secure Software Development Framework (SSDF)*: https://csrc.nist.gov/pubs/sp/800/218/final

## Validation
Fetched and parsed the saved inventory from `main`.
- All 3 Subject entries contain 8 Topic groups each.
- All group labels match their Core Topic mappings exactly.
- All 96 entries are valid strings, with no within-group duplicate labels.
- Topic inventory now contains 100 Subject keys and 2,884 Topic records (up from 97 keys and 2,788 Topics).
- Static validation only; application code unchanged, no browser/runtime test run.

## Remaining work
Continue Software Engineering and the wider catalog. These are initial Topic inventories, not exhaustive coverage claims.

## Exact references
- Topic inventory commit: `665a064ce4773f36f2a2cc6357264408de303924`
- Topic inventory: https://github.com/imnotseyren/peldra/blob/main/topic-inventory.json
