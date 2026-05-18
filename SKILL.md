---
name: better-ai-research
description: Multi-lens research workflow for producing structured research projects from a question. Use when Codex needs to run or continue a Research Skill Graph project, create evidence-backed analysis through technical, economic, historical, geopolitical, contrarian, and first-principles lenses, maintain the Obsidian-style knowledge base, or generate the final DOCX research paper from project markdown files.
---

# Better AI Research

Use this skill to run the Research Skill Graph in this folder. Treat the folder as both an Obsidian vault and a reusable research methodology.

## Start Here

For a new research question:

1. Read [index.md](index.md) completely.
2. Read [research-log.md](research-log.md), [knowledge/concepts.md](knowledge/concepts.md), and [knowledge/data-points.md](knowledge/data-points.md) for prior work and reusable knowledge.
3. Create `projects/YYYY-MM-DD-topic-slug/`.
4. Create the project `README.md` with the research question, date started, status, scope, boundaries, output goal, selected framework, depth level, and selected lenses.
5. Follow the execution phases in [index.md](index.md) in order.

When continuing existing research, check [research-log.md](research-log.md), list `projects/`, then read only the active project folder's `README.md` and relevant project files before continuing.

## Reading Discipline

Do not read the entire vault upfront. Follow the progressive loading pattern:

- Read methodology files only when the phase requires them.
- Read each lens file only immediately before applying that lens.
- Read project files only for the active project.
- Keep append-only knowledge files open as shared memory, but add to them only after project completion.

Use wikilinks (`[[like-this]]`) when cross-referencing vault files from research outputs.

## Research Flow

Default to Standard Research unless the user asks for a quick scan or deep dive:

- Quick Scan: select the 3 most relevant lenses and use about 5 strong sources.
- Standard Research: use all 6 lenses and about 15-25 sources.
- Deep Dive: use all 6 lenses, generate lens sub-questions first, and seek 50+ sources with primary evidence where possible.

For each selected lens, read its file in `lenses/`, research through that lens only, and write `projects/YYYY-MM-DD-topic-slug/lens-[name].md` with findings, tiered sources, confidence, surprises, and contradictions with previous lenses.

Each lens must rethink the question from its own angle. Let the lenses disagree; preserve the tension so synthesis can extract insight.

## Source And Citation Rules

Use [methodology/source-evaluation.md](methodology/source-evaluation.md) before collecting evidence. Prefer primary sources and clearly label source tiers.

All citations in lens files and final outputs must use markdown link syntax:

```markdown
[Source Title](https://url) (Tier 1)
```

Avoid plain-text citations without URLs because the DOCX generator uses markdown links to create footnotes and the bibliography.

## Synthesis And Final Outputs

During synthesis, read [methodology/contradiction-protocol.md](methodology/contradiction-protocol.md) and [methodology/synthesis-rules.md](methodology/synthesis-rules.md). Then create:

- `synthesis.md`
- `executive-summary.md`
- `deep-dive.md`
- `key-players.md`
- `open-questions.md`

After final outputs are complete:

1. Append new concepts to [knowledge/concepts.md](knowledge/concepts.md).
2. Append new data points to [knowledge/data-points.md](knowledge/data-points.md).
3. Append the completed project to [research-log.md](research-log.md).
4. Run `node scripts/generate-paper.js projects/YYYY-MM-DD-topic-slug/`.
5. Update the project `README.md` status to `complete`.

If dependencies are missing, run `npm install` from the skill folder before generating the DOCX.

## Project Hygiene

Keep project output inside its project folder. Do not overwrite existing knowledge entries; append dated updates instead. Preserve local research history and do not delete or rewrite prior projects unless the user explicitly asks.

## New Tooling (2026-05)

This vault now includes first-class tooling to reduce friction:

- **Bootstrap a new project**: `npm run new-project -- "Your research question"`
  - Creates properly named folder + skeleton README
  - Supports `--quick`, `--depth`, `--framework`, automatic `index.md` update, and lens stubs
- **Validate before publishing**: `npm run validate-project -- projects/YYYY-MM-DD-topic`
  - Checks required files, citation format (`[Title](url)`), and content quality signals
- **One-time setup on fresh clones**: `npm run setup`
- **Archive old projects safely**: `node scripts/archive-project.js projects/xxx`
  - Generates a durable `project-index.md` so knowledge doesn't become orphaned

Always run the validator before generating the final DOCX paper.
