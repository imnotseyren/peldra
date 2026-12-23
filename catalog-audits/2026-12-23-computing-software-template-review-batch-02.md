# PELDRA Computing & Software Template Review — Batch 02

Date: 2026-12-23  
Repository: `imnotseyren/peldra`  
Branch: `main`  
Scope: Static cross-check of eight computing-related Subject families against ACM/IEEE curricular and professional knowledge frameworks. No catalog data or application code was modified.

## Executive result

Eight Subject families were reviewed: Computer Engineering, Software Engineering, Information Technology, Information Systems, Cybersecurity, Data Science, Artificial Intelligence, and Computer Networks.

- Subjects in scope: 218
- Subjects with a Core Topic inventory mapping: 218
- Subjects using the same broad computing-oriented eight-group template: 214
- Subjects using a different, engineering-oriented sequence: 1
- Subjects assigned an evidently unrelated biology/ecology-oriented sequence: 3
- Catalog entries changed: 0

### Family-level results

| Subject family | Subjects | Distinct group sequences | Finding |
|---|---:|---:|---|
| Computer Engineering | 28 | 1 | All 28 share the same computing template |
| Software Engineering | 29 | 2 | 28 share computing template; 1 biological template mismatch |
| Information Technology | 29 | 1 | All 29 share the same computing template |
| Information Systems | 28 | 2 | 27 share computing template; 1 ecology template mismatch |
| Cybersecurity | 26 | 1 | All 26 share the same computing template |
| Data Science | 25 | 1 | All 25 share the same computing template |
| Artificial Intelligence | 25 | 3 | 23 computing template; 1 engineering template; 1 biological template mismatch |
| Computer Networks | 28 | 1 | All 28 share the same computing template |
| **Total** | **218** | — | **214 common computing template; 3 mismatch candidates; 1 engineering-specific variant** |

## Main finding: broad template reuse

The common sequence is:

1. Foundations, models, and computational principles
2. Architecture, components, and system design
3. Algorithms, methods, and implementation
4. Data, representation, and information management
5. Development workflows, tools, and engineering practice
6. Testing, evaluation, reliability, and quality
7. Security, privacy, ethics, and governance
8. Applications, integration, and emerging technologies

These dimensions can be relevant across computing, but using the same headings for highly distinct Subjects (for example, Software Requirements Engineering, Processor Design, Network Security, Data Visualization, and AI Planning and Search) does not itself demonstrate adequate specialist coverage. A proper refinement should retain applicable shared foundations while adding or replacing groups with discipline-specific areas.

## High-confidence mismatch candidates

The following three Subject IDs contain the same eight-group sequence normally used for biology-oriented subjects. The sequence includes terms such as “Molecular, cellular, and organismal mechanisms,” “Resources, habitats, and system interactions,” and “Applications, diagnosis, intervention, or management.”

1. **Software Maintenance and Evolution**  
   ID: `subject-core-software-engineering-software-maintenance-and-evolution`  
   The assigned group sequence describes biological mechanisms and intervention rather than software maintenance and software evolution.

2. **Enterprise Resource Planning Systems**  
   ID: `subject-core-information-systems-enterprise-resource-planning-systems`  
   The assigned group sequence describes environmental systems, habitats, field methods, and ecological management rather than enterprise processes and information systems.

3. **Evolutionary Computation**  
   ID: `subject-core-artificial-intelligence-evolutionary-computation`  
   Although evolutionary computation is inspired by biological evolution, the assigned sequence focuses on molecular/cellular/organismal mechanisms and biological research methods. Its Core Topics should instead focus on computational search and optimization methods.

### Recommended direction for corrective design

These are proposals for a later implementation batch, not changes made in this audit.

- **Software Maintenance and Evolution:** software change and maintenance processes; program comprehension; impact analysis; refactoring and restructuring; regression testing; configuration and release management; technical debt and modernization; legacy-system evolution.
- **Enterprise Resource Planning Systems:** enterprise process models; ERP functional modules; enterprise data and master-data management; configuration and customization; systems integration; implementation and organizational change; operations and performance; governance, controls, and analytics.
- **Evolutionary Computation:** evolutionary search foundations; representations and fitness functions; selection and genetic operators; genetic algorithms; evolutionary strategies and programming; genetic programming; multiobjective and constrained optimization; hybrid, co-evolutionary, and adaptive methods; evaluation and benchmarking.

The AI Systems Engineering Subject uses a separate engineering-oriented sequence. This is not automatically a mismatch, but it should be reviewed for appropriate AI lifecycle, model/system integration, assurance, deployment, and monitoring coverage.

## Framework cross-check

### ACM/IEEE-CS/AAAI CS2023

CS2023 identifies 17 computing knowledge areas, including Algorithmic Foundations, Architecture and Organization, Artificial Intelligence, Data Management, Foundations of Programming Languages, Human-Computer Interaction, Networking and Communication, Operating Systems, Parallel and Distributed Computing, Security, Software Development Fundamentals, and Software Engineering. This provides a more differentiated framework than one generic eight-group template for all computing specializations.

Source: https://csed.acm.org/knowledge-areas/

### IEEE Computer Society SWEBOK Guide V4.0a

SWEBOK V4.0a describes 18 software-engineering knowledge areas and specifically includes Software Architecture, Software Engineering Operations, and Software Security as knowledge areas added in Version 4.0. Its topic structure is useful for reviewing software requirements, design, construction, testing, maintenance, operations, quality, and security.

Sources:
- https://www.computer.org/education/bodies-of-knowledge/software-engineering
- https://www.computer.org/education/bodies-of-knowledge/software-engineering/topics
- https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf

### ACM/IEEE-CS IT2027

The IT2027 framework organizes Information Technology education into ten competency domains: Artificial Intelligence, Cloud Computing, Cybersecurity, Data, Ethics and the Profession, Infrastructure, Organizational Management, Quantum Computing, Software Development, and User Experience. It supports treating IT as a distinct professional and educational area rather than assuming it is interchangeable with computer science or software engineering.

Source: https://curricula.acm.org/IT2027/

## Recommendations

1. Keep shared computing foundations where they apply, but do not treat the generic sequence as a completed specialist taxonomy.
2. Prioritize correcting the three biology/ecology template mismatches after confirming the exact Subject parent IDs and checking for child Topic/Lesson data.
3. Review the 214 common-template Subjects in small domain-specific batches. Start with Software Engineering, Computer Engineering, Cybersecurity, and Data Science, then continue through IT, Information Systems, AI, and Networks.
4. Preserve stable IDs and parent-child relationships. Do not bulk-replace all 214 mappings.
5. Add source-backed, discipline-specific Core Topic groups only when they represent meaningful knowledge areas not already covered.

## Validation performed

- Parsed live `subject-inventory.json` and `core-topic-inventory.json` from `main`.
- Reconstructed the 218 Subject IDs from their Subject-family keys and names.
- Confirmed all 218 expected mappings exist.
- Compared full ordered Core Topic group arrays and counted distinct sequences per family.
- Identified the three biology/ecology-template mismatches and one engineering-specific variant.
- Checked the four flagged IDs against `topic-inventory.json`; none currently has a separate Topic-inventory entry.
- Cross-checked against ACM CS2023, IEEE Computer Society SWEBOK V4.0a, and ACM/IEEE-CS IT2027.
- Static inspection only; no runtime/browser test was run.
- No catalog data or application code was modified.

## Source snapshot

- `core-topic-inventory.json` blob SHA: `bd4ce5dc1c49d80e518a287c15eb26d5a2b0aa88`
- `subject-inventory.json` blob SHA: `eb0608812cc9795b634e07a6863f9f295ed60332`
- `topic-inventory.json` blob SHA: `cb929b0f95585cdb560783e34a4203ad86690c6d`

## Next task

Prepare a narrowly scoped correction proposal for the three mismatched Subjects, then begin a discipline-specific review of the common computing template. Do not replace the shared template across all 214 Subjects as a single operation.
