# Computer Engineering Core Topic Refinement — Batch 05

Date: 2026-12-23  
Repository: https://github.com/imnotseyren/peldra  
Branch: main

## Scope
Continued System 001 Core Topic quality refinement. Reviewed five remaining specialist Subjects under Computer Engineering and replaced their generic eight-group mappings with discipline-specific group structures.

## Subjects refined
1. Computer Hardware Engineering
2. Processor Design
3. Hardware Security
4. Internet of Things Engineering
5. Real-Time Computing Systems

## Catalog changes
Updated `core-topic-inventory.json` only. Each of the five existing Subject IDs now has eight distinct, subject-relevant Core Topic groups (40 groups total). All Subject IDs were preserved.

The mappings distinguish:
- Hardware engineering: circuits, architecture, digital design, VLSI/SoC, interfaces, verification, power/reliability, and lifecycle.
- Processor design: ISA, datapath/microarchitecture, pipelining, execution, memory hierarchy, parallel architectures, efficiency, and verification.
- Hardware security: threat models, roots of trust, platform integrity, isolation, firmware resilience, physical attack surfaces at a conceptual level, assurance, supply-chain trust, and recovery.
- IoT engineering: architecture, sensing/actuation, connectivity, edge/cloud processing, interoperability, device security/privacy, reliability/energy, and applications/sustainability.
- Real-time computing: timing requirements, scheduling, RTOS, concurrency, I/O/network timing, platform co-design, timing verification, and safety/reliability.

Added six source records, bringing the inventory source list to 18.

## Source basis
- ACM/IEEE-CS CE2016: computer-engineering knowledge areas include circuits/electronics, computer architecture, digital design, embedded systems, networks, information security, systems engineering, and software design.
- ACM/IEEE-CS/AAAI CS2023 Architecture and Organization: supports processor datapaths, pipelining, memory hierarchy, performance/energy, heterogeneous architectures, and secure processor architectures.
- NIST SP 800-193: supports firmware protection, integrity, detection, and recovery as platform-security concerns.
- IEEE 2413-2019: supports IoT architecture frameworks and cross-domain stakeholder concerns.
- NASA RTOS 101 and Cambridge University Press: support timing/deadline requirements, scheduling, synchronization, RTOS architecture, schedulability analysis, and reliability.

## Validation
- Updated JSON fetched again from GitHub and parsed successfully.
- All five target Subject IDs exist.
- Each target has exactly eight Core Topic groups.
- All 40 group labels are unique within their respective Subject mapping.
- Total Core Topic inventory keys remain 4,613 (no Subject mapping keys added or removed).
- Source records: 18.
- Validation type: static JSON and mapping-integrity checks. No browser/runtime test was needed because application code and loader behavior were unchanged.

## Remaining work
- Continue source-backed Computer Engineering and Software Engineering refinement in small domain-specific batches.
- Do not apply a blanket template replacement to remaining Subjects.
- Continue broader computing/scientific template review; proceed to Topic expansion only after the parent Core Topic quality review is sufficiently complete.

## References
- ACM/IEEE-CS CE2016: https://www.acm.org/binaries/content/assets/education/ce2016-final-report.pdf
- CS2023 Architecture and Organization: https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm
- NIST SP 800-193: https://csrc.nist.gov/pubs/sp/800/193/final
- IEEE 2413-2019: https://standards.ieee.org/ieee/2413/6226/
- NASA RTOS 101: https://www.nasa.gov/wp-content/uploads/2016/10/482489main_4100_-_rtos_101.pdf
- Cambridge University Press, Real-Time Systems and Scheduling Concepts: https://doi.org/10.1017/CBO9780511973345.009

## Commit
Catalog update commit: `68adcf5af99e3d90f60e6fc339edfc0b069e7197`
