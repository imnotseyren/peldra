# PELDRA Core Topic Template Review — Batch 01

Date: 2026-12-23  
Repository: `imnotseyren/peldra`  
Branch: `main`  
Scope: Bounded static review of highly repeated Core Topic labels and one exact repeated engineering-oriented group sequence. No catalog entries were changed.

## Executive result

- Core Topic inventory entries inspected: 4,613 Subject-ID mappings.
- Occurrences of **“Applications, integration, and emerging technologies”**: 871.
- Subjects carrying one exact eight-group engineering-oriented sequence: 241.
- The exact sequence appears across 29 ID-prefix groupings, including renewable energy, energy systems, materials science, and nanotechnology.
- Three representative groupings contained 25 renewable-energy Subjects, 22 energy-systems Subjects, and 27 materials-science Subjects with the same exact eight-group sequence.
- This is evidence of template reuse, not proof that every shared group is inappropriate. No entries were renamed or removed.

## Representative repeated sequence

1. Engineering foundations, principles, and requirements
2. Materials, components, and physical systems
3. Analysis, modelling, and design methods
4. Processes, fabrication, and implementation
5. Instrumentation, measurement, and control
6. Testing, reliability, safety, and standards
7. Optimization, sustainability, and lifecycle
8. Applications, integration, and emerging technologies

Representative Subject IDs:
- `subject-core-renewable-energy-solar-energy-systems`
- `subject-core-energy-systems-energy-conversion`
- `subject-core-materials-science-metallurgy`
- `subject-core-nanotechnology-nanomaterials`

## Academic cross-check

The OECD Frascati Manual's Fields of R&D classification distinguishes engineering areas such as civil, electrical/electronic/information, mechanical, chemical, materials, medical, environmental, and nano-technology engineering. It also explains that classification should consider the subject matter, methods and professional profiles, and areas of application. This supports reviewing each Subject in its own disciplinary context rather than assuming one identical template is sufficient.

UNESCO ISCED-F 2013 separately classifies fields such as natural sciences, ICT, engineering/manufacturing/construction, agriculture, and health, with further detailed fields. It is a useful broad taxonomy cross-check, but it is an education-field classification rather than a complete topic outline.

Sources:
- OECD, *Frascati Manual 2015*, Fields of R&D classification and discussion of classification principles: https://www.oecd.org/en/publications/frascati-manual-2015_9789264239012-en.html
- OECD, *Frascati Manual 2015*, classification table (PDF): https://www.oecd.org/content/dam/oecd/en/publications/reports/2015/10/frascati-manual-2015_g1g57dcb/9789264239012-en.pdf
- UNESCO Institute for Statistics, ISCED: https://www.uis.unesco.org/en/methods-and-tools/isced
- UNESCO-UIS, *ISCED Fields of Education and Training 2013 — Detailed field descriptions*: https://unesdoc.unesco.org/in/documentViewer.xhtml?+v=2.1.196&ark=%2Fark%3A%2F48223%2Fpf0000235049%2FPDF%2F235049eng.pdf&file=%2Fin%2Frest%2FannotationSVC%2FDownloadWatermarkedAttachment%2Fattach_import_63478a00-96f0-4fee-aea7-1533d340d96f%3F_%3D235049eng.pdf&id=p%3A%3Ausmarcdef_0000235049&locale=en&multi=true

## Findings and recommendations

1. Retain the eight broad engineering dimensions provisionally where they genuinely apply; they cover recognizable engineering concerns.
2. Review whether each Subject also needs discipline-specific Core Topic groups. For example, solar-energy systems, wind-energy systems, hydropower, materials science, and nanotechnology should not be considered fully described merely because the same engineering workflow categories are present.
3. Do not automatically delete shared labels. Some cross-disciplinary concepts are legitimately shared.
4. For the next batch, sample the other high-frequency templates in computing/software and scientific domains, then compare the actual Subject-level groups with relevant discipline taxonomies.
5. Record specific additions or renames only after parent Subject and child Topic/Lesson context is inspected.

## Validation performed

- Parsed the live `core-topic-inventory.json` from `main`.
- Counted repeated labels and exact group-array matches.
- Compared the repeated sequence across representative Subject-ID families.
- Cross-checked field boundaries against OECD and UNESCO classification references.
- No application runtime or browser test was run; no catalog data or application code was modified.

## Source snapshot

- `core-topic-inventory.json` blob SHA: `bd4ce5dc1c49d80e518a287c15eb26d5a2b0aa88`
- `subject-inventory.json` blob SHA: `eb0608812cc9795b634e07a6863f9f295ed60332`
- `data.json` blob SHA: `5edcef2be6ecac41b97bf85942c46cf1135bd70f`

## Next task

Review the most frequent computing/software and scientific templates across a small cross-domain sample. Resolve the old handoff's stale wording that initial Core Topic coverage is still unfinished; the latest loader-aware audit records initial coverage for all 4,699 reconstructed Subjects and makes quality refinement the active phase.
