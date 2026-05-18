#!/usr/bin/env node
/**
 * Research Skill Graph — New Project Bootstrap
 *
 * Creates a new, correctly structured research project folder with a high-quality
 * README skeleton, optionally lens stubs, and automatically updates the active
 * Research Question block in index.md.
 *
 * Usage:
 *   node scripts/new-project.js "Is there demand for seasonal mobile BESS in ERCOT?"
 *
 * With options:
 *   node scripts/new-project.js "Question here" \
 *     --framework Decision \
 *     --depth Standard \
 *     --lenses technical,economic,geopolitical,contrarian,first-principles \
 *     --scope "US markets 2025-2027" \
 *     --goal "Prioritize GTM for seasonal rental product" \
 *     --quick
 *
 * Flags:
 *   --quick              Shorthand for Quick Scan (3 most relevant lenses)
 *   --framework <name>   Verification | Causal | Scenario | Decision
 *   --depth <level>      "Quick Scan" | Standard | "Deep Dive"
 *   --lenses <list>      Comma-separated list (technical,economic,...)
 *   --scope <text>
 *   --goal <text>
 *   --no-index-update    Do not modify index.md
 *   --no-lens-stubs      Do not create stub lens-*.md files
 *
 * The script is intentionally designed to be usable by both humans and AI agents.
 */

const fs = require("fs");
const path = require("path");

// ---------------------------------------------------------------------------

const args = process.argv.slice(2);

if (args.length === 0 || args[0].startsWith("--")) {
  printHelp();
  process.exit(1);
}

const question = args[0];

// Parse flags
const options = parseOptions(args.slice(1));

const PROJECTS_DIR = path.join(__dirname, "..", "projects");
const INDEX_MD = path.join(__dirname, "..", "index.md");

// ---------------------------------------------------------------------------

function printHelp() {
  console.log(`
Research Skill Graph — New Project Bootstrap

Usage:
  node scripts/new-project.js "Your research question here" [options]

Options:
  --quick                    Quick Scan preset (3 lenses, lighter template)
  --framework <name>         Verification | Causal | Scenario | Decision (default: Decision)
  --depth <level>            "Quick Scan" | Standard | "Deep Dive" (default: Standard)
  --lenses <a,b,c>           Comma-separated lens list
  --scope <text>             Scope and boundaries
  --goal <text>              Output / decision goal
  --no-index-update          Do not update the Research Question block in index.md
  --no-lens-stubs            Do not create stub lens files
  --help                     Show this message

Examples:
  node scripts/new-project.js "Is seasonal mobile BESS viable in MISO?"
  node scripts/new-project.js "Why are transformer lead times exploding?" --quick
  node scripts/new-project.js "..." --framework Causal --depth "Deep Dive"
`);
}

function parseOptions(flagArgs) {
  const opts = {
    framework: "Decision",
    depth: "Standard",
    lenses: null,
    scope: "[DEFINE BOUNDARIES — what's in, what's out]",
    goal: "[what decision does this research inform?]",
    updateIndex: true,
    createLensStubs: true,
    quick: false,
  };

  for (let i = 0; i < flagArgs.length; i++) {
    const arg = flagArgs[i];
    const next = flagArgs[i + 1];

    if (arg === "--quick") {
      opts.quick = true;
      opts.depth = "Quick Scan";
    } else if (arg === "--framework" && next) {
      opts.framework = next;
      i++;
    } else if (arg === "--depth" && next) {
      opts.depth = next;
      i++;
    } else if (arg === "--lenses" && next) {
      opts.lenses = next;
      i++;
    } else if (arg === "--scope" && next) {
      opts.scope = next;
      i++;
    } else if (arg === "--goal" && next) {
      opts.goal = next;
      i++;
    } else if (arg === "--no-index-update") {
      opts.updateIndex = false;
    } else if (arg === "--no-lens-stubs") {
      opts.createLensStubs = false;
    } else if (arg === "--help" || arg === "-h") {
      printHelp();
      process.exit(0);
    }
  }

  // Apply Quick Scan defaults if requested
  if (opts.quick && !opts.lenses) {
    // Sensible default 3-lens set for many decision-oriented questions
    opts.lenses = "technical,economic,contrarian";
  }

  return opts;
}

// ---------------------------------------------------------------------------

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

function getToday() {
  const d = new Date();
  return d.toISOString().slice(0, 10); // YYYY-MM-DD
}

function getLensList(opts) {
  if (opts.lenses) {
    return opts.lenses.split(",").map((s) => s.trim()).filter(Boolean);
  }
  // Default full set for Standard / Deep Dive
  return [
    "technical",
    "economic",
    "historical",
    "geopolitical",
    "contrarian",
    "first-principles",
  ];
}

// ---------------------------------------------------------------------------

function generateReadme({ date, slug, question, framework, depth, lenses, scope, goal }) {
  const lensList = lenses.map((l) => `- [[lens-${l}]]`).join("\n");

  const lensFiles = lenses.map((l) => `lens-${l}.md`).join("\n");

  return `# ${date}: ${question.slice(0, 80)}${question.length > 80 ? "..." : ""}

## Project Info
- **Date Started**: ${date}
- **Status**: in-progress
- **Framework**: ${framework}
- **Depth**: ${depth}
- **Lenses**: ${lenses.join(", ")}
- **Research Question**: ${question}
- **Scope & Boundaries**: ${scope}
- **Output Goal**: ${goal}

## Research Plan
- [ ] Phase 1: Preparation (read research-log, concepts, data-points)
- [ ] Phase 2: Framework & Depth confirmed
- [ ] Phase 3: Multi-Lens Analysis
${lenses.map((l) => `  - [ ] lens-${l}.md`).join("\n")}
- [ ] Phase 4: Synthesis (synthesis.md)
- [ ] Phase 5: Final Outputs + Knowledge Capture + DOCX

## Expected Output Files
\`\`\`
projects/${date}-${slug}/
├── README.md
${lenses.map((l) => `├── lens-${l}.md`).join("\n")}
├── synthesis.md
├── executive-summary.md
├── deep-dive.md
├── key-players.md
├── open-questions.md
└── ${slug}.docx
\`\`\`

## Lenses to Execute
${lensList}

## Notes
- Follow the execution protocol in [[index]].
- Use the Project Validator before generating the final paper:
  \`node scripts/validate-project.js projects/${date}-${slug}\`
- All source citations must use markdown link syntax: \`[Source Title](https://url) (Tier N)\`.
`;
}

// ---------------------------------------------------------------------------

function generateLensStub(lensName, date, slug) {
  const title = lensName.charAt(0).toUpperCase() + lensName.slice(1);
  return `# Lens: ${title}

**Project**: ${date}-${slug}
**Status**: in-progress

## Core Questions
- (Populate from the lens file in lenses/${lensName}.md)

## Key Findings
- 

## Sources Used
- 

## Surprises
- 

## Contradictions with Previous Lenses
- 

## Confidence
- 
`;
}

// ---------------------------------------------------------------------------

function updateIndexMd(date, slug, question, scope, goal) {
  if (!fs.existsSync(INDEX_MD)) {
    console.warn("Warning: index.md not found — skipping automatic update.");
    return false;
  }

  let content = fs.readFileSync(INDEX_MD, "utf-8");

  // We replace the specific "Research Question" block at the top
  const newBlock =
    `**Research Question**: ${question}\n` +
    `**Scope**: ${scope}\n` +
    `**Time Horizon**: [how far back and forward are we looking?]\n` +
    `**Output Goal**: ${goal}\n` +
    `**Active Project**: [[projects/${date}-${slug}/README]]\n`;

  // Replace the old block (lines 9-12 area)
  const blockRegex =
    /(\*\*Research Question\*\*: \[PASTE YOUR QUESTION HERE\][^\n]*\n\*\*Scope\*\*: [^\n]*\n\*\*Time Horizon\*\*: [^\n]*\n\*\*Output Goal\*\*: [^\n]*)/;

  if (blockRegex.test(content)) {
    content = content.replace(blockRegex, newBlock.trimEnd());
  } else {
    // Fallback: try a looser match on the header area
    content = content.replace(
      /\*\*Research Question\*\*:.*?\*\*Output Goal\*\*: [^\n]*/s,
      newBlock.trimEnd()
    );
  }

  fs.writeFileSync(INDEX_MD, content, "utf-8");
  return true;
}

// ---------------------------------------------------------------------------

function main() {
  const date = getToday();
  const slug = slugify(question);
  const folderName = `${date}-${slug}`;
  const projectDir = path.join(PROJECTS_DIR, folderName);

  const lenses = getLensList(options);

  if (fs.existsSync(projectDir)) {
    console.error(`Error: Project folder already exists: ${projectDir}`);
    process.exit(1);
  }

  fs.mkdirSync(projectDir, { recursive: true });

  // Generate and write README
  const readmeContent = generateReadme({
    date,
    slug,
    question,
    framework: options.framework,
    depth: options.depth,
    lenses,
    scope: options.scope,
    goal: options.goal,
  });

  fs.writeFileSync(path.join(projectDir, "README.md"), readmeContent, "utf-8");

  // Create lens stubs if requested
  if (options.createLensStubs) {
    for (const lens of lenses) {
      const stub = generateLensStub(lens, date, slug);
      fs.writeFileSync(path.join(projectDir, `lens-${lens}.md`), stub, "utf-8");
    }
  }

  // Update index.md (unless disabled)
  let indexUpdated = false;
  if (options.updateIndex) {
    indexUpdated = updateIndexMd(date, slug, question, options.scope, options.goal);
  }

  // Success output
  console.log(`\n✅ Created new research project`);
  console.log(`   Folder: projects/${folderName}/`);
  console.log(`   README: projects/${folderName}/README.md`);
  if (options.createLensStubs) {
    console.log(`   Lens stubs: ${lenses.map((l) => `lens-${l}.md`).join(", ")}`);
  }
  if (indexUpdated) {
    console.log(`   Updated active Research Question block in index.md`);
  }

  console.log(`\nNext steps:`);
  console.log(`   1. Review and refine the project README (especially Scope & Goal)`);
  console.log(`   2. Read [[research-log]], [[concepts]], and [[data-points]]`);
  console.log(`   3. Begin Phase 3 — work through each lens in order`);
  console.log(`   4. Before generating the DOCX, run:`);
  console.log(`      npm run validate-project -- projects/${folderName}`);
  console.log(`   5. Generate paper:`);
  console.log(`      node scripts/generate-paper.js projects/${folderName}\n`);
}

main();
