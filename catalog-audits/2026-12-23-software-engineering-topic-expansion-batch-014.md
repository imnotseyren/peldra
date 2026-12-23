# Software Engineering Topic Expansion — Batch 014

Date: 2026-12-23  
Repository: `imnotseyren/peldra`  
Branch: `main`

## Scope
Added an initial Topic inventory for the parent Subject **Software Engineering**, using its 14 existing Core Topic groups.

## Changes
- Added 14 Topic groups, aligned exactly to the current Core Topic group labels.
- Added 4 Topics per group (56 total).
- Preserved all existing Subject IDs and Topic inventory records.
- Topic inventory increased from 93 to 94 Subject keys and now contains 2692 Topic records.

## Source basis
- IEEE Computer Society, *Guide to the Software Engineering Body of Knowledge (SWEBOK) Guide V4.0a*: https://www.computer.org/education/bodies-of-knowledge/software-engineering
- SWEBOK topic overview: https://www.computer.org/education/bodies-of-knowledge/software-engineering/topics
- ACM/IEEE-CS/AAAI, *Computer Science Curricula 2023*: https://csed.acm.org/knowledge-areas/

The Topic groups are an initial structured outline based on recognized software-engineering knowledge areas. They are not a claim of exhaustive coverage or a substitute for later Lesson-level source review.

## Validation
Re-fetched the saved `topic-inventory.json` from `main` and parsed it as JSON.
- Target Subject exists with exactly 14 groups.
- Every Topic group label matches the corresponding Core Topic label and order.
- Each group contains exactly 4 non-empty string entries.
- No within-group duplicate Topic labels.
- Existing Subject entries preserved by updating the fetched current file.
- Static validation only; no application runtime/browser test (application code unchanged).

## Remaining work
Continue Topic expansion in small source-backed batches across the remaining disciplines. Review the Software Engineering Topic outline for depth and source coverage before Lesson development.

## Exact references
- Topic inventory commit: `0b54cbcf4ef79701d3545ce5d568bbef23aff5e0`
- Topic inventory: https://github.com/imnotseyren/peldra/blob/main/topic-inventory.json
- Core Topic inventory source snapshot SHA: `e7cd4cc2fe039f030879c4b9cbfbb98189a490d6`
