# Computer Engineering Topic Expansion — Batch 007

Date: 2026-12-23  
Repository: `imnotseyren/peldra`  
Branch: `main`

## Scope
Added subject-specific Topic inventories for:
- Computer Hardware Engineering
- Processor Design
- Hardware Security

## Changes
- Added 8 Topic groups per Subject, matching the exact Core Topic group labels.
- Added 4 distinct Topics per group: 32 per Subject, 96 Topics total.
- Preserved existing Subject IDs and Topic inventory records.

## Source basis
Disciplinary organization follows the established Computer Engineering curriculum framework and hardware-security guidance:
- ACM/IEEE-CS, *Computer Engineering Curricula 2016 (CE2016)*: https://www.acm.org/binaries/content/assets/education/ce2016-final-report.pdf
- NIST SP 800-193, *Platform Firmware Resiliency Guidelines*: https://csrc.nist.gov/pubs/sp/800/193/final

## Validation
Fetched the saved file from `main` and parsed it as JSON.
- All 3 target Subjects have 8 Topic groups each.
- All group labels exactly match their Core Topic mappings.
- All 96 Topic entries are strings; no within-group duplicate labels were detected.
- Topic inventory now contains 68 Subject keys and 1,836 Topic records (up from 65 keys and 1,740 Topics).
- Static validation only; application code was not changed, so no browser/runtime test was run.

## Remaining work
Continue expanding the remaining Computer Engineering Subjects and the wider catalog. These are initial Topic inventories, not claims of exhaustive coverage.

## Exact references
- Topic inventory commit: `fda56515f4721868547f7b07fd7515455110dbd8`
- Topic inventory: https://github.com/imnotseyren/peldra/blob/main/topic-inventory.json
