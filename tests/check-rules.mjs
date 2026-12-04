// Checks that RESULTS-CHECK.md still follows its own rules.
// Run: node tests/check-rules.mjs
import { readFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(join(root, rel), "utf8");
const source = read("RESULTS-CHECK.md");
const failures = [];
const check = (ok, message) => {
  if (!ok) failures.push(message);
};

// Part A has exactly 11 numbered rules, 1 to 11 in order.
const partA = source.split("## Part A")[1]?.split("\n## Part B")[0] ?? "";
const ruleNumbers = [...partA.matchAll(/^(\d+)\. /gm)].map((m) => Number(m[1]));
check(
  ruleNumbers.length === 11 && ruleNumbers.every((n, i) => n === i + 1),
  `Part A should have rules 1 to 11, found: ${ruleNumbers.join(", ") || "none"}`
);

// Parts A to F, in order.
const parts = [...source.matchAll(/^## Part ([A-Z])\./gm)].map((m) => m[1]).join("");
check(parts === "ABCDEF", `Parts should be A to F in order, found: ${parts}`);

// Setup report headings 1 to 6 and check report headings 1 to 7, in order.
for (const [section, count] of [["### F1.", 6], ["### F2.", 7]]) {
  const body = source.split(section)[1]?.split("\n### ")[0] ?? "";
  const nums = [...body.matchAll(/^\*\*(\d+)\. /gm)].map((m) => Number(m[1]));
  check(
    nums.length === count && nums.every((n, i) => n === i + 1),
    `${section} should have headings 1 to ${count}, found: ${nums.join(", ") || "none"}`
  );
}

// The four goal verdicts, in the table.
for (const v of ["Met", "Not met", "Too early to tell", "Can't tell"]) {
  check(new RegExp(`^\\| ${v} \\|`, "m").test(source), `Verdict missing from the table: ${v}`);
}

// Fixed sentences.
for (const sentence of [
  "I'll read your project only. I won't change anything.",
  "I'll look at these once we've agreed what success means, so the numbers can't shape the goal.",
  "Next time, please remove names and contact details before pasting.",
  "Tracking visitors may need their consent where you work; check the rules before you switch it on.",
  "Deciding what to do with these results is a judgement call about your product: your goals, your users and what you're willing to trade off. It's often worth talking it through with someone who has made calls like this before.",
  "Create a file called RESULTS-PLAN.md",
  "Setup complete (6 of 6 parts)",
  "Check complete (7 of 7 parts)",
]) {
  check(source.includes(sentence), `Fixed sentence missing: "${sentence}"`);
}

// The boundary line appears exactly once.
const boundary = "Deciding what to do with these results is a judgement call";
check(source.split(boundary).length === 2, "The boundary line must appear exactly once");

// Never recommends, never judges success or failure in its own words.
check(/Never recommend one, rank them or call one best/.test(source), "Rule against recommending is missing");
check(/never call a result a success or a failure/.test(source), "Rule against calling success or failure is missing");

// The 4-week floor for the check date.
check(/at least 4 weeks after launch/.test(source), "The 4-week floor for the check date is missing");

// No em or en dashes in anything people read.
const peopleRead = ["RESULTS-CHECK.md", "README.md", "CHANGELOG.md", "docs/claude-chat.md"];
for (const f of readdirSync(join(root, "start"))) peopleRead.push(`start/${f}`);
for (const rel of peopleRead) {
  read(rel)
    .split("\n")
    .forEach((line, i) => {
      if (/[–—]/.test(line)) failures.push(`Dash in ${rel}, line ${i + 1}`);
    });
}

// Words a directory policy check may misread, anywhere in what ships.
for (const rel of ["RESULTS-CHECK.md", "README.md"]) {
  check(!/dangerously|skip-permissions|bypassPermissions/i.test(read(rel)), `Policy-sensitive word in ${rel}`);
}

// The skill pre-approves only reading tools (directory rule for unverified organisations).
const skill = read("plugins/results-check/skills/run/SKILL.md");
check(/^allowed-tools: Read, Grep, Glob$/m.test(skill), "SKILL.md allowed-tools must be exactly Read, Grep, Glob");

// The README says it asks only for totals.
check(/only totals|Totals and counts only/i.test(read("README.md")), "README must say it asks only for totals");

// Short enough for every tool's chat box.
const words = source.split(/\s+/).filter(Boolean).length;
check(words < 4500, `RESULTS-CHECK.md has ${words} words; the limit is 4,500`);

// Generated files match the source.
try {
  execFileSync("node", [join(root, "scripts/build-skill"), "--check"], { stdio: "pipe" });
} catch (err) {
  failures.push(`build-skill --check failed: ${String(err.stderr || err.message).trim()}`);
}

if (failures.length) {
  console.error(failures.map((f) => `FAIL ${f}`).join("\n"));
  process.exit(1);
}
console.log(`All checks passed (${words} words).`);
