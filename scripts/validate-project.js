#!/usr/bin/env node
/**
 * Research Skill Graph — Project Validator
 *
 * Validates that a research project folder is structurally complete and follows
 * citation hygiene rules before generating the final DOCX paper.
 *
 * Usage:
 *   node scripts/validate-project.js projects/2026-05-18-my-topic
 *   node scripts/validate-project.js projects/2026-05-18-my-topic --strict
 *
 * Exit codes:
 *   0 = Clean (or only minor warnings)
 *   1 = Warnings present (acceptable to continue)
 *   2 = Errors present (should fix before generating paper)
 */

const fs = require("fs");
const path = require("path");

const projectPath = process.argv[2];
const strict = process.argv.includes("--strict");

if (!projectPath) {
  console.error("Usage: node scripts/validate-project.js <project-folder-path> [--strict]");
  process.exit(2);
}

const absProject = path.resolve(projectPath);
if (!fs.existsSync(absProject)) {
  console.error(`Project folder not found: ${absProject}`);
  process.exit(2);
}

const folderName = path.basename(absProject);

// ---------------------------------------------------------------------------

let errors = 0;
let warnings = 0;
const issues = [];

function error(msg) {
  errors++;
  issues.push({ type: "ERROR", msg });
}

function warn(msg) {
  warnings++;
  issues.push({ type: "WARN", msg });
}

function ok(msg) {
  // no-op for now, could collect later
}

// ---------------------------------------------------------------------------

// 1. Required files
const requiredFiles = [
  "README.md",
  "executive-summary.md",
  "deep-dive.md",
  "synthesis.md",
  "key-players.md",
  "open-questions.md",
];

const lensFiles = fs
  .readdirSync(absProject)
  .filter((f) => f.startsWith("lens-") && f.endsWith(".md"))
  .sort();

const hasLensFiles = lensFiles.length > 0;

requiredFiles.forEach((file) => {
  const p = path.join(absProject, file);
  if (!fs.existsSync(p)) {
    error(`Missing required file: ${file}`);
  }
});

if (!hasLensFiles) {
  error("No lens files found (expected lens-*.md or ##-*.md files)");
} else if (lensFiles.length < 3) {
  warn(`Only ${lensFiles.length} lens file(s) found. Standard research recommends 6.`);
}

// 2. README sanity
const readmePath = path.join(absProject, "README.md");
let readmeContent = "";
if (fs.existsSync(readmePath)) {
  readmeContent = fs.readFileSync(readmePath, "utf-8");

  if (!readmeContent.includes("Research Question")) {
    warn("README.md does not contain 'Research Question' section");
  }
  if (readmeContent.includes("[DEFINE BOUNDARIES")) {
    warn("README.md still contains placeholder text for Scope & Boundaries");
  }
  if (readmeContent.includes("[what decision does this research inform?")) {
    warn("README.md still contains placeholder text for Output Goal");
  }
  if (readmeContent.includes("Status**: in-progress")) {
    warn("Project status is still 'in-progress' — remember to mark complete after Phase 5");
  }
}

// 3. Citation format hygiene (the most important check)
const mdFiles = fs
  .readdirSync(absProject)
  .filter((f) => f.endsWith(".md") && f !== "README.md");

let totalCitations = 0;
let badCitations = 0;
const citationRegex = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g;
const badCitationRegex = /\[([^\]]+)\]\s*\((Tier\s*\d)\)/i; // catches [Title] (Tier 1) without URL

mdFiles.forEach((file) => {
  const content = fs.readFileSync(path.join(absProject, file), "utf-8");

  // Count good citations
  const goodMatches = [...content.matchAll(citationRegex)];
  totalCitations += goodMatches.length;

  // Look for plain-text or malformed citations
  const lines = content.split("\n");
  lines.forEach((line, idx) => {
    // Detect patterns like "LBNL Report (Tier 2)" or "Source: Foo (Tier 1)" without a URL
    if (
      /\((Tier\s*\d[^)]*)\)/i.test(line) &&
      !/\]\(https?:\/\//.test(line)
    ) {
      // Ignore if it's just mentioning tiers in methodology text
      if (!/Tier\s*1:/.test(line) && !/Tier\s*2:/.test(line)) {
        badCitations++;
        warn(`${file}:${idx + 1} — Possible plain-text citation: "${line.trim().slice(0, 80)}"`);
      }
    }
  });
});

if (totalCitations === 0) {
  error("No properly formatted citations found ([Title](https://...)). The DOCX will have no footnotes.");
} else if (totalCitations < 8) {
  warn(`Only ${totalCitations} properly formatted citations found. Standard research aims for 15-25+ across all lenses.`);
}

if (badCitations > 0) {
  error(`${badCitations} citation(s) appear to be in plain-text format instead of [Title](https://url)`);
}

// 4. Rough content quality signals
const synthesisPath = path.join(absProject, "synthesis.md");
if (fs.existsSync(synthesisPath)) {
  const syn = fs.readFileSync(synthesisPath, "utf-8");
  if (syn.length < 400) {
    warn("synthesis.md is quite short (< 400 chars). Consider expanding the tension and agreement maps.");
  }
}

const execPath = path.join(absProject, "executive-summary.md");
if (fs.existsSync(execPath)) {
  const exec = fs.readFileSync(execPath, "utf-8");
  if (exec.length < 300) {
    warn("executive-summary.md is short. Aim for 350-600 words for a strong summary.");
  }
}

// 5. Project folder naming convention (soft)
if (!/^\d{4}-\d{2}-\d{2}-/.test(folderName)) {
  warn("Folder name does not follow recommended YYYY-MM-DD-topic-slug convention");
}

// ---------------------------------------------------------------------------

// Final report
console.log(`\n=== Research Project Validation: ${folderName} ===\n`);

if (issues.length === 0) {
  console.log("✅ Project looks clean. Ready for DOCX generation.\n");
} else {
  issues.forEach((iss) => {
    const prefix = iss.type === "ERROR" ? "❌ ERROR" : "⚠️  WARN ";
    console.log(`${prefix}: ${iss.msg}`);
  });
  console.log("");
}

console.log(`Summary:`);
console.log(`  Lens files found: ${lensFiles.length}`);
console.log(`  Properly formatted citations: ${totalCitations}`);
console.log(`  Errors: ${errors}`);
console.log(`  Warnings: ${warnings}`);

if (errors > 0) {
  console.log(`\n❌ Validation failed with ${errors} error(s). Fix the issues above before generating the paper.\n`);
  process.exit(2);
} else if (warnings > 0) {
  if (strict) {
    console.log(`\n⚠️  --strict mode: warnings treated as errors.\n`);
    process.exit(2);
  } else {
    console.log(`\n⚠️  Validation passed with warnings. You can proceed, but consider addressing the items above.\n`);
    process.exit(1);
  }
} else {
  console.log(`\n✅ All checks passed.\n`);
  process.exit(0);
}
