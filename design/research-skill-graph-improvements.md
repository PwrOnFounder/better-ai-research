# Design: Tooling & Methodology Improvements for the Research Skill Graph

**Date**: 2026-04-24  
**Status**: Approved — Implementation in progress  
**Author**: Grok (in collaboration with user)  
**Goal**: Stress-test the current Research Skill Graph system and design targeted improvements to methodology and tooling before any implementation begins.

**Approval Note (2026-04-24)**: User reviewed and approved the full document. Explicitly answered "yes" to all open questions in Section 8:
- Bootstrap script **should** automatically update the Research Question block in `index.md`.
- Archive layer **should** support an `archive/` directory inside the repo.
- Include **Quick Scan** preset (lighter README + 3 lens stubs).
- Validator should include reasonable content guidance (not only pure structural checks).
- Script naming: `new-project.js` (with `node scripts/new-project.js` usage).

---

## 1. Executive Summary

The Research Skill Graph is a high-quality, structured research methodology. However, after auditing the current implementation and state of the repository, several systemic frictions and failure modes were identified that reduce reliability, increase cognitive load, and risk loss of provenance.

This document proposes **four high-leverage improvements** focused on tooling, with minor supporting methodology updates. The emphasis is on:

- Reducing setup and project initiation friction
- Preventing "knowledge without provenance" situations
- Making project quality visible and enforceable
- Hardening the existing DOCX generation pipeline

These changes preserve the core philosophy (6 lenses, progressive reading discipline, append-only knowledge, lens tension) while making the system significantly more robust for repeated use by both humans and AI agents.

---

## 2. Background & Current State

### 2.1 What Exists Today (Strengths)
- Clear execution protocol in `index.md`
- Well-designed 6-lens system with consistent structure across all lenses
- Mature source tier system and synthesis/contradiction methodology
- Functional DOCX generator (`scripts/generate-paper.js`) with footnote registry and post-processing hacks for `docx-js` bugs
- Knowledge compounding via `concepts.md` and `data-points.md`
- SKILL.md enabling use as a Grok (and previously Claude) custom skill

### 2.2 Problems Identified in Audit

| # | Problem | Impact | Evidence |
|---|---------|--------|----------|
| 1 | **No project bootstrap tooling** | Every new project requires manual folder creation + writing a complex README from memory | No `scripts/new-project*`; index.md Phase 1 expects manual work |
| 2 | **Provenance loss** | 4 completed projects are logged and seeded the knowledge base, but their detailed artifacts no longer exist in `projects/`. All `[[wikilinks]]` are broken | `research-log.md`, `knowledge/concepts.md` entries referencing missing folders |
| 3 | **No project validation** | Nothing enforces required files, citation format (`[Title](url)`), or structural completeness before running paper generation | Generator ran on `_example` and produced 0 footnotes with no warning |
| 4 | **High first-time setup friction** | Users must manually copy templates and run obscure git commands | `index.md:167-178` |
| 5 | **DOCX generator fragility** | Brittle when files are missing; ugly auto-generated filenames; limited metadata extraction from README | Observed behavior on `_example/` |
| 6 | **Reading discipline is advisory only** | Nothing prevents an AI (or tired human) from skipping the "read research-log + concepts first" step | Protocol exists but is long and easy to shortcut |

These problems were not hypothetical — they are the current state of this repository.

---

## 3. Goals & Success Metrics

### Primary Goals
- A new user or fresh AI session can start a correctly structured Standard Research project in under 5 minutes with minimal guidance.
- Knowledge is never orphaned from its source project (provenance is preserved even under aggressive pruning).
- Every completed project can be mechanically validated for structural and citation hygiene.
- The DOCX generator degrades gracefully and provides actionable feedback.

### Success Metrics (Post-Implementation)
- `node scripts/new-project.js "Research question..."` produces a ready-to-use project folder with valid skeleton.
- `node scripts/validate-project.js <path>` returns clean exit code + report on real projects.
- Running the full protocol on a new project results in 100% of citations using the required `[text](url)` format.
- Deleting detailed lens files no longer breaks research-log and concept links (archive layer exists).
- First-time `npm run setup` fully prepares a fresh clone.

---

## 4. Proposed Improvements (Detailed Design)

### Improvement 1: Project Bootstrap Tool (`scripts/new-project.js`)

**Problem**: Creating a new project is the highest-friction recurring step. The current protocol requires remembering folder naming, README structure, and metadata fields.

**Solution**: A CLI tool that creates a complete, valid project skeleton.

#### 4.1.1 Interface

```bash
# Non-interactive (preferred for AI agents)
node scripts/new-project.js \
  --question "Is there demand for seasonal mobile BESS in ERCOT?" \
  --framework "Decision" \
  --depth "Standard" \
  --lenses "technical,economic,geopolitical,contrarian" \
  --scope "US markets, 2024-2027" \
  --goal "Inform GTM prioritization for seasonal rental product"

# Interactive mode (for humans)
node scripts/new-project.js
```

The tool will:
- Auto-generate `YYYY-MM-DD-topic-slug` folder name (using a simple slugifier + date).
- Create the folder under `projects/`.
- Generate `README.md` with all required sections from the protocol.
- Optionally create stub `lens-*.md` files (empty or with output format headers).
- Print next instructions (e.g., "Now update the Research Question section in index.md").

#### 4.1.2 Generated README Skeleton (Required Fields)

The generated README must contain (at minimum):

```markdown
# YYYY-MM-DD: Topic Title

## Project Info
- **Date Started**: YYYY-MM-DD
- **Status**: in-progress
- **Framework**: ...
- **Depth**: Quick Scan | Standard | Deep Dive
- **Lenses**: list of selected lenses
- **Research Question**: ...
- **Scope & Boundaries**: ...
- **Output Goal**: ...

## Research Plan
- [ ] Phase 1: Preparation complete
- [ ] Phase 2: Framework & Depth selected
...
```

It should also include a "Next Steps" section tailored to the chosen depth.

#### 4.1.3 Integration Points
- Must update `index.md` "Research Question" header area (or print clear instructions).
- Should respect the "selected lenses" list when generating stubs.
- Output should be immediately usable by `generate-paper.js` once populated.

#### 4.1.4 Alternatives Considered
- Pure interactive prompts only (rejected — AI agents need non-interactive path).
- Using a template file with variable substitution (acceptable secondary implementation).

---

### Improvement 2: Project Validator (`scripts/validate-project.js`)

**Problem**: There is no mechanical way to know if a project is "done enough" to generate a paper or archive it.

**Solution**: A validator that checks structural, citation, and completeness rules.

#### 4.2.1 Checks Performed

1. **Required Files**
   - `README.md` (with key fields populated)
   - At least one `lens-*.md` or `##-*.md`
   - `executive-summary.md`, `deep-dive.md`, `synthesis.md`, `key-players.md`, `open-questions.md`

2. **Citation Format** (critical)
   - Scan all `.md` files (except README) for source references.
   - Require that every citation uses `[Title](https://...)` form.
   - Flag plain-text citations like "LBNL (Tier 1)" as errors.

3. **Lens Coverage**
   - Warn if fewer than 3 lenses used on Standard+ depth.
   - Warn if contradictions/surprises sections are empty in lens files.

4. **Knowledge Capture**
   - Check that the project is mentioned in `research-log.md`.
   - (Future) Check that new concepts/data points were appended.

5. **Metadata Sanity**
   - Status is not still "in-progress" when running final validation.

#### 4.2.2 Output Example

```
✓ README.md has required fields
✗ 3 plain-text citations found in lens-economic.md (lines 27, 41, 89)
✓ All 6 lenses present
⚠ executive-summary.md is only 180 words (recommended 300-500)
✓ No broken internal project links
```

Exit code: 0 = clean, 1 = warnings only, 2 = errors blocking paper generation.

#### 4.2.3 Integration
- Should be runnable at any time during research.
- Recommended to run automatically before `generate-paper.js` (or at least documented as a pre-step).
- Can be called from SKILL.md instructions.

---

### Improvement 3: Lightweight Project Archive & Provenance Layer

**Problem**: The current design assumes all project folders will live forever. In reality, detailed research artifacts are large and often get pruned or moved. When this happens, the knowledge base becomes a collection of broken links.

**Solution**: Introduce an explicit, minimal "project archive record" that survives aggressive cleanup.

#### 4.3.1 Archive Artifact

Every project folder will eventually contain (or be replaced by) a small `project-index.md` (or `archive.md`) with:

```markdown
# Project Index: 2026-04-21-bess-market-testing-pilots

**Research Question**: ...
**Status**: complete
**Date Completed**: 2026-04-21
**Lenses Used**: ...
**Key Findings (summary)**: ...
**Key Tensions**: ...
**Open Questions**: ...
**Concepts Introduced**: list
**Data Points Added**: N
**Location of Full Artifacts**: (this folder / archive link / git history SHA)
```

When pruning:
- The `project-index.md` + `README.md` (minimal) + `research-log.md` entry stay in the main repo.
- Heavy files (`lens-*.md`, `deep-dive.md`, DOCX) can be moved to an `archive/` directory, git-annex, or external storage.
- All wikilinks in `research-log.md` and `concepts.md` will point to the stable `project-index.md`.

#### 4.3.2 Migration Path for Existing Broken Links

- Create a one-time migration script that generates `project-index.md` files for historical projects (using data from the research-log).
- Update all existing `[[projects/.../README]]` links to point to `.../project-index.md`.

#### 4.3.3 Benefits
- Solves the exact failure mode observed in this repo today.
- Enables "light" vs "full" clones of the vault.
- Makes the Obsidian graph useful again even after pruning.

---

### Improvement 4: First-Time Setup & DOCX Resilience

#### 4.4.1 One-Command Setup

Add to `package.json`:

```json
"scripts": {
  "setup": "node scripts/setup.js"
}
```

`scripts/setup.js` will:
- Copy templates if the real files don't exist (or are still the template content).
- Run the `git update-index --skip-worktree` commands.
- Install dependencies if needed.
- Print a success message with "next step: read index.md".

#### 4.4.2 DOCX Generator Hardening

Changes to `generate-paper.js`:

- Detect missing critical files and emit clear warnings instead of silent empty sections.
- Improve title/filename derivation: parse the first H1 or the "Research Question" from README.
- Add a `--strict` flag that fails if validation errors exist (integrates with Improvement 2).
- Better handling of projects that only have partial lens files.

#### 4.4.3 Methodology Sidecar (Minor)

Add a short "Project Initiation Checklist" at the top of `index.md` (above the Research Question) so both humans and AIs have an at-a-glance gate before starting work.

---

## 5. Cross-Cutting Concerns

### 5.1 CLI / Script Conventions
- All new scripts should live in `scripts/`.
- They should accept `--help`.
- They should be usable both interactively and in non-interactive/AI contexts.
- Prefer Node.js (already used by `generate-paper.js`).

### 5.2 Updates to Core Documentation
- `SKILL.md` must be updated to mention the new tools and recommend running the validator.
- `index.md` should reference the bootstrap script in Phase 1.
- `README.md` (repo root) should mention the new developer tooling.

### 5.3 Backwards Compatibility
- All improvements must work with existing projects.
- The validator must not reject old projects that followed the previous (looser) citation rules — it should warn instead.

---

## 6. Implementation Roadmap

**Phase 0 — Design Review (current)**
- Review and approve this document.
- Prioritize the four improvements (or adjust scope).

**Phase 1 — Foundation (Highest Leverage)**
1. Implement Project Bootstrap script (Improvement 1)
2. Implement Project Validator (Improvement 2)

**Phase 2 — Provenance Safety**
3. Design + implement Lightweight Archive format + migration for existing broken links (Improvement 3)

**Phase 3 — Polish & Resilience**
4. Setup script + DOCX hardening (Improvement 4)
5. Update SKILL.md, index.md, and root README

**Phase 4 — Validation**
- Run a full research project (Standard or Deep Dive) using only the new tooling from a fresh clone.
- Measure against the success metrics in Section 3.

---

## 7. Risks & Trade-offs

- **Over-engineering risk**: Adding too many scripts could make the system feel heavier. Mitigation: keep each tool narrowly focused and optional.
- **AI prompt injection / drift**: New scripts must have extremely clear help text and examples so AIs don't misuse them.
- **Scope creep**: The archive layer could become complex. Keep the archive record deliberately minimal.
- **Maintenance burden**: Every new script increases long-term ownership cost. Prioritize only the top 2–3 if time is limited.

---

## 8. Open Questions (for Discussion)

1. Should the bootstrap script also update `index.md` automatically (the "Research Question" block at the top), or is that too magical?
2. For the archive layer: should we support an `archive/` directory inside the repo, or only external storage references?
3. Do we want a "Quick Scan" preset that generates a lighter README and only 3 lens stubs?
4. Should the validator be strict about the "at least 15-25 sources" guidance, or only structural checks?
5. Naming: `new-project` vs `init-project` vs `start-research`?

---

## 9. Validation & Testing Plan

After implementation:

- Test bootstrap + validator + paper generation end-to-end on a new topic.
- Test the full flow from a completely fresh clone using `npm run setup`.
- Verify that pruning a project folder down to only `project-index.md` + `README.md` does not break the knowledge graph links.
- Run the validator against one of the historical (currently broken) projects after migration.
- Confirm that an AI agent following the updated SKILL.md can complete a small project with fewer protocol violations.

---

**Next Step After Review**

Once this design is approved (with any modifications), we will move to implementation, starting with the Project Bootstrap script as the highest-ROI item.

---

*This document itself can be treated as a meta-research artifact and referenced in future `research-log.md` entries if desired.*