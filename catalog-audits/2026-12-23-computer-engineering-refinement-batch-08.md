# Computer Engineering Core Topic Refinement — Batch 008

Date: 2026-12-23
Repository: https://github.com/imnotseyren/peldra
Branch: main

## Scope
Refined five Computer Engineering Subjects:
- Reconfigurable Computing
- Computer Interconnects
- Computer Performance Evaluation
- Computer Hardware Verification
- Processor Microarchitecture

## Changes
Added eight distinct, subject-specific Core Topic groups per Subject (40 labels total). The group structures cover programmable and adaptive hardware; on-chip and system interconnects; benchmarking and performance modeling; simulation/formal verification and design-for-test; and processor pipeline, speculation, execution, memory and multicore microarchitecture.

Existing Subject IDs were preserved. The existing ACM/IEEE-CS CE2016 curriculum source record was reused as the broad computer-engineering classification reference. No Topic-inventory records were overwritten.

## Validation
The saved Core Topic inventory and Topic inventory were re-fetched from `main`.
- Both JSON files parsed successfully.
- All five target IDs are present.
- Each target has eight unique Core Topic labels.
- Total Core Topic mapping keys remain 4,613.
- No target has an existing Topic-inventory mapping.
- Application code was unchanged; no browser/runtime test was needed for this data-only batch.

## Remaining work
Continue the remaining Computer Engineering Subjects, then continue the wider System 001 Core Topic quality review before Topic expansion and Lesson development.

## Commit
Catalog update: `a228f1914dc915e939a9653f8df31b0348a29b21`
