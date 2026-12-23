# PELDRA Autonomous Development Workflow

Last updated: 2026-12-23
Repository: https://github.com/imnotseyren/peldra
Default branch: main

## Source of truth
GitHub is authoritative for code, catalog data, project decisions, progress, and audit history. Chat history is not the project database.

At the start of each development session:
1. Read `DEVELOPMENT_STATUS.md`.
2. Inspect the current branch head and only the files required for the task.
3. Check the latest relevant audit report and source-file versions.
4. Treat old commit SHAs and chat summaries as historical until verified against the live repository.

## Autonomous task cycle
For each user goal, work through this cycle without asking for routine approval:

1. **Understand** — translate the goal into a bounded, testable task; preserve established requirements.
2. **Inspect** — read only relevant files and identify dependencies, risks, and existing behavior.
3. **Plan** — choose the smallest coherent implementation batch.
4. **Implement** — make targeted edits; preserve IDs, schemas, hierarchy, and unrelated behavior.
5. **Validate** — run relevant static checks and, when appropriate, focused runtime/browser checks. Never claim a check that was not run.
6. **Review** — inspect the resulting diff or changed files, check for unintended scope expansion, and verify the saved commit.
7. **Record** — update `DEVELOPMENT_STATUS.md` and add a dated report under `catalog-audits/` for substantial catalog/research batches, or the appropriate audit location for other systems.
8. **Report** — give the user a concise audit: task, files changed, findings, validation, commit, and next action.

## Batch and chat efficiency
- Keep each batch domain-coherent and small enough to inspect and validate reliably.
- Do not paste entire source files, inventories, or large JSON objects into chat.
- Summarize large data processing as counts, exceptions, and representative examples.
- Fetch only needed files or line ranges; do not repeatedly reload unchanged files.
- Avoid redundant status narration. Report meaningful results, not tool-by-tool activity.
- If the conversation becomes slow, continue in a fresh chat using this file and `DEVELOPMENT_STATUS.md`.

## Change safety
- The user has authorized direct repository development for PELDRA. Routine, reversible, in-scope implementation and documentation commits do not require repeated confirmation.
- Do not delete or overwrite substantial existing data, change public-facing product direction, alter core schemas, rewrite major architecture, expose secrets, or make destructive/irreversible changes without asking first.
- Before every write, fetch the latest version and use its current blob SHA where required. If a concurrent update is detected, re-fetch and reconcile rather than force-overwriting.
- Prefer additive, focused changes. Preserve stable identifiers and established hierarchy:
  **Core Subject → Subject → Core Topics → Topic → Lessons**.
- Do not claim a catalog is complete or academically verified based only on structural counts.
- Do not add SERYEN AI ahead of the established order of PELDRA systems.

## Validation policy
- Static integrity checks are allowed throughout development.
- Incremental testing is authorized; the former restriction against testing before all systems were complete is superseded.
- Choose tests proportionate to the change. Avoid expensive full-suite runs when a targeted check gives sufficient evidence.
- Record exact commands/checks and pass/fail outcomes. Distinguish static validation from runtime/browser testing.

## Progress and audit records
- `DEVELOPMENT_STATUS.md` is the compact, current recovery checkpoint. Update it after meaningful progress.
- `catalog-audits/` stores detailed dated catalog research and quality reports.
- Keep historical reports immutable; add new reports rather than silently rewriting history.
- Every substantial batch report must include scope, files changed, counts/findings, source basis where relevant, validation performed, remaining issues, and exact commit/file references.

## User-facing autonomy
Proceed independently on routine in-scope work. Ask one concise question only when a genuine decision is blocked by missing requirements, conflicting instructions, a destructive change, or a material product choice. Be transparent about uncertainty and blockers. Do not promise background execution or zero lag.
