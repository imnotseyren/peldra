# PELDRA Computing Classification Corrections — Batch 03

Date: 2026-12-23  
Repository: `imnotseyren/peldra`  
Branch: `main`  
Scope: Correct three verified computing Subject/Core Topic mismatches in the existing inventory. Subject IDs and hierarchy were preserved.

## Executive result

- Subject mappings corrected: 3
- Core Topic groups per corrected Subject: 8
- Existing Subject IDs changed: 0
- Existing Topic-inventory mappings overwritten: 0
- Total Core Topic Subject mappings after update: 4,613
- Unique Subject IDs after update: 4,613
- Source records in Core Topic inventory: 11 (6 new references added)
- JSON parse and targeted post-write verification: passed

## Corrections made

### 1. Software Maintenance and Evolution

ID: `subject-core-software-engineering-software-maintenance-and-evolution`

Replaced the unrelated biology-oriented sequence with:
1. Software maintenance foundations and lifecycle
2. Program comprehension and reverse engineering
3. Change management and impact analysis
4. Refactoring, restructuring, and reengineering
5. Maintenance testing and quality assurance
6. Configuration, version, and release management
7. Legacy systems, modernization, and migration
8. Maintainability, technical debt, and software evolution

Academic basis: SWEBOK identifies software maintenance as a core software engineering knowledge area and describes the activities needed to support software throughout its operational life, including modification, enhancement, and adaptation.

### 2. Enterprise Resource Planning Systems

ID: `subject-core-information-systems-enterprise-resource-planning-systems`

Replaced the unrelated ecology-oriented sequence with:
1. ERP foundations and enterprise process integration
2. Enterprise architecture and platform design
3. Functional modules and business process management
4. Enterprise data, master data, and transaction management
5. ERP configuration, customization, and extensibility
6. Systems integration, interoperability, and data migration
7. Implementation, project management, and organizational change
8. Operations, security, governance, and enterprise analytics

Academic basis: Cambridge University Press describes ERP as integrated software supporting organizational processes and transactions through enterprise-wide data and real-time information. University ERP curricula additionally cover functional modules, architecture, configuration, implementation, integration, transition, and operations.

### 3. Evolutionary Computation

ID: `subject-core-artificial-intelligence-evolutionary-computation`

Replaced the unrelated molecular/cellular biology sequence with:
1. Foundations, principles, and theoretical models
2. Problem representation, fitness functions, and population models
3. Selection, variation, and evolutionary operators
4. Genetic algorithms and evolutionary strategies
5. Genetic programming and evolutionary programming
6. Differential evolution, swarm intelligence, and hybrid methods
7. Constraint handling and multiobjective optimization
8. Experimental design, benchmarking, and applications

Academic basis: university course frameworks cover genetic algorithms, evolutionary programming, evolutionary strategies, genetic programming, representations, fitness, operators, differential evolution, swarm methods, multiobjective optimization, constraints, and empirical evaluation. Biological evolution remains relevant as inspiration and theory, but cellular and organismal biology are not appropriate Core Topic groupings for this computational Subject.

## Sources added to the inventory

1. IEEE Computer Society — SWEBOK: https://www.computer.org/education/bodies-of-knowledge/software-engineering
2. Cambridge University Press — ERP Systems Background: https://www.cambridge.org/core/books/abs/enterprise-resource-planning-systems/erp-systems-background/C5E447608EABDEE64A41600343A084EF
3. Dr. B. R. Ambedkar University Delhi — Enterprise Resource Planning course: https://aud.delhi.gov.in/enterprise-resource-planning
4. Wright State University — CS 766 Evolutionary Computation syllabus: https://corescholar.libraries.wright.edu/cecs_syllabi/145/
5. Adelaide University — Evolutionary Computation course: https://adelaide.edu.au/study/courses/comp-3033/
6. IIT Guwahati — Evolutionary Computation: https://www.iitg.ac.in/mech/academics/pg-courses-electives/latest/evolutionary-computation/

## Validation performed

- Fetched the latest `core-topic-inventory.json`, changed only the three specified Subject-ID arrays, and appended six source records.
- Confirmed the JSON parses after the update.
- Confirmed all 4,613 Subject-ID keys remain unique and the total mapping count is unchanged.
- Confirmed all three IDs remain present and each has exactly eight Core Topic groups matching the intended replacement.
- Confirmed none of the three IDs currently has a separate Topic-inventory mapping, so no existing Topic data was overwritten.
- Confirmed the updated file was fetched again from `main` after commit.
- No application code, base catalog hierarchy, Subject IDs, or Topic inventory entries were changed.
- Static data validation only; no browser/runtime test was run.

## File changed

- `core-topic-inventory.json`
- Previous blob SHA: `bd4ce5dc1c49d80e518a287c15eb26d5a2b0aa88`
- Updated blob SHA: `3f96837aa1b77f772330c24642a2f669b1eb56db`

## Next task

Review the common computing template in domain-specific batches. Do not bulk-replace all 214 common-template mappings. Then continue the scientific-template review and broader Core Topic quality audit.
