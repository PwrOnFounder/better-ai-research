#!/usr/bin/env node
/**
 * Research Skill Graph — First-Time / Fresh Clone Setup
 *
 * Prepares a fresh clone of the repository so it is ready for research work.
 * Safe to run multiple times.
 *
 * Usage:
 *   npm run setup
 *   node scripts/setup.js
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const ROOT = path.join(__dirname, "..");

const filesToInitialize = [
  {
    template: "research-log.template.md",
    target: "research-log.md",
    description: "Research log",
  },
  {
    template: "knowledge/concepts.template.md",
    target: "knowledge/concepts.md",
    description: "Concepts knowledge base",
  },
  {
    template: "knowledge/data-points.template.md",
    target: "knowledge/data-points.md",
    description: "Data points knowledge base",
  },
];

console.log("🔧 Research Skill Graph — Setup\n");

let didWork = false;

// 1. Initialize knowledge files from templates if they don't exist or are empty
filesToInitialize.forEach(({ template, target, description }) => {
  const templatePath = path.join(ROOT, template);
  const targetPath = path.join(ROOT, target);

  const targetExists = fs.existsSync(targetPath);
  const isEmptyOrTemplate = !targetExists || fs.readFileSync(targetPath, "utf-8").trim().length < 100;

  if (isEmptyOrTemplate && fs.existsSync(templatePath)) {
    fs.copyFileSync(templatePath, targetPath);
    console.log(`   ✓ Initialized ${description} from template`);
    didWork = true;
  } else if (targetExists) {
    console.log(`   • ${description} already initialized`);
  }
});

// 2. Run git skip-worktree so local knowledge files are never accidentally committed
try {
  const knowledgeFiles = [
    "research-log.md",
    "knowledge/concepts.md",
    "knowledge/data-points.md",
  ];

  knowledgeFiles.forEach((file) => {
    const full = path.join(ROOT, file);
    if (fs.existsSync(full)) {
      try {
        execSync(`git update-index --skip-worktree "${file}"`, {
          cwd: ROOT,
          stdio: "pipe",
        });
      } catch (e) {
        // git command can fail in non-git environments or if already set — not fatal
      }
    }
  });

  console.log("   ✓ Git skip-worktree set for local knowledge files");
} catch (err) {
  console.log("   • (git skip-worktree step skipped — not a git repo or already configured)");
}

// 3. Ensure node_modules exists
const nodeModules = path.join(ROOT, "node_modules");
if (!fs.existsSync(nodeModules)) {
  console.log("\n   Installing dependencies...");
  execSync("npm install", { cwd: ROOT, stdio: "inherit" });
  didWork = true;
} else {
  console.log("   • Dependencies already installed");
}

console.log("\n✅ Setup complete.\n");

if (didWork) {
  console.log("You can now start a new research project with:\n");
  console.log("   npm run new-project -- \"Your research question here\"\n");
} else {
  console.log("Everything was already configured. Ready to research.\n");
}

console.log("Recommended next reading: [[index]] (the execution protocol)\n");
