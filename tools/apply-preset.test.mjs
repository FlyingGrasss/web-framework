import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import test from "node:test";

const execFileAsync = promisify(execFile);
const repositoryRoot = fileURLToPath(new URL("../", import.meta.url));
const installerPath = path.join(repositoryRoot, "tools", "apply-preset.mjs");

async function createTarget(packageManager = "pnpm@10.0.0") {
  const target = await mkdtemp(path.join(tmpdir(), "web-framework-target-"));
  await writeFile(
    path.join(target, "package.json"),
    `${JSON.stringify({ name: "target", private: true, packageManager }, null, 2)}\n`,
    "utf8",
  );
  return target;
}

async function runInstaller(target, ...args) {
  return execFileAsync(process.execPath, [installerPath, target, ...args], {
    cwd: repositoryRoot,
  });
}

test("skill frontmatter names match their directories", async () => {
  const skillsRoot = path.join(repositoryRoot, ".agents", "skills");
  const entries = await readdir(skillsRoot, { withFileTypes: true });

  for (const entry of entries.filter((candidate) => candidate.isDirectory())) {
    const content = await readFile(path.join(skillsRoot, entry.name, "SKILL.md"), "utf8");
    const frontmatter = content.match(/^---\r?\nname: ([a-z0-9]+(?:-[a-z0-9]+)*)\r?\ndescription: (.+)\r?\n---/);

    assert.ok(frontmatter, `${entry.name} must have valid name and description frontmatter`);
    assert.equal(frontmatter[1], entry.name);
  }
});

test("installs rules and all bundled skills", async (context) => {
  const target = await createTarget();
  context.after(() => rm(target, { recursive: true, force: true }));

  const { stdout } = await runInstaller(target);
  const rules = await readFile(
    path.join(target, ".agents", "skills", "project-rules", "SKILL.md"),
    "utf8",
  );
  assert.ok(!(await readdir(target)).includes("AGENTS.md"));
  const cacheSkill = await readFile(
    path.join(target, ".agents", "skills", "cache-design", "SKILL.md"),
    "utf8",
  );
  const designReference = await readFile(
    path.join(target, ".agents", "web-framework", "design-system.md"),
    "utf8",
  );

  assert.match(stdout, /Applied nextjs-fullstack preset/);
  assert.match(rules, /Verify the Installed Stack First/);
  assert.match(cacheSkill, /name: cache-design/);
  assert.match(designReference, /Minimal White Design System/);
});

test("preserves existing managed paths without force", async (context) => {
  const target = await createTarget();
  context.after(() => rm(target, { recursive: true, force: true }));
  const rulesPath = path.join(target, ".agents", "skills", "project-rules", "SKILL.md");
  await mkdir(path.dirname(rulesPath), { recursive: true });
  await writeFile(rulesPath, "keep me\n", "utf8");

  await assert.rejects(runInstaller(target), (error) => {
    assert.match(error.stderr, /Refusing to overwrite existing managed paths/);
    return true;
  });

  assert.equal(await readFile(rulesPath, "utf8"), "keep me\n");
});

test("force replaces managed skills but preserves unrelated skills", async (context) => {
  const target = await createTarget();
  context.after(() => rm(target, { recursive: true, force: true }));

  const managedSkill = path.join(target, ".agents", "skills", "cache-design");
  const unrelatedSkill = path.join(target, ".agents", "skills", "my-private-skill");
  await mkdir(managedSkill, { recursive: true });
  await mkdir(unrelatedSkill, { recursive: true });
  await writeFile(path.join(managedSkill, "SKILL.md"), "old\n", "utf8");
  await writeFile(path.join(unrelatedSkill, "SKILL.md"), "private\n", "utf8");

  await runInstaller(target, "--force");

  const installed = await readFile(path.join(managedSkill, "SKILL.md"), "utf8");
  const unrelated = await readFile(path.join(unrelatedSkill, "SKILL.md"), "utf8");
  assert.match(installed, /name: cache-design/);
  assert.equal(unrelated, "private\n");
});

test("rejects a target that declares another package manager", async (context) => {
  const target = await createTarget("npm@11.0.0");
  context.after(() => rm(target, { recursive: true, force: true }));

  await assert.rejects(runInstaller(target), (error) => {
    assert.match(error.stderr, /this preset requires pnpm/);
    return true;
  });
});
