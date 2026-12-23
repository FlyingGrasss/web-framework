#!/usr/bin/env node

import { access, cp, mkdir, readFile, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const repositoryRoot = fileURLToPath(new URL("../", import.meta.url));

function fail(message) {
  console.error(`Error: ${message}`);
  process.exitCode = 1;
}

function printUsage() {
  console.log(`Usage: pnpm run apply:preset -- <target-project> [--force]

Copies the Next.js project-rules skill, design reference, and bundled project
skills into an existing pnpm project. Existing managed paths are preserved
unless --force is provided. Unrelated skills are never removed.`);
}

async function pathExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const args = process.argv.slice(2);

  if (args.includes("--help") || args.includes("-h")) {
    printUsage();
    return;
  }

  const force = args.includes("--force");
  const unknownOptions = args.filter((arg) => arg.startsWith("-") && arg !== "--force");
  const positional = args.filter((arg) => !arg.startsWith("-"));

  if (unknownOptions.length > 0) {
    fail(`Unknown option: ${unknownOptions.join(", ")}`);
    printUsage();
    return;
  }

  if (positional.length !== 1) {
    fail("Provide exactly one target project path.");
    printUsage();
    return;
  }

  const targetRoot = path.resolve(positional[0]);

  let targetStats;
  try {
    targetStats = await stat(targetRoot);
  } catch {
    fail(`Target project does not exist: ${targetRoot}`);
    return;
  }

  if (!targetStats.isDirectory()) {
    fail(`Target must be a directory: ${targetRoot}`);
    return;
  }

  const targetPackagePath = path.join(targetRoot, "package.json");
  let targetPackage;

  try {
    targetPackage = JSON.parse(await readFile(targetPackagePath, "utf8"));
  } catch (error) {
    const detail = error instanceof SyntaxError ? "contains invalid JSON" : "was not found";
    fail(`Target package.json ${detail}: ${targetPackagePath}`);
    return;
  }

  if (
    typeof targetPackage.packageManager === "string" &&
    !targetPackage.packageManager.startsWith("pnpm@")
  ) {
    fail(
      `Target declares ${targetPackage.packageManager}; this preset requires pnpm.`,
    );
    return;
  }

  const skillsRoot = path.join(repositoryRoot, ".agents", "skills");
  const skillEntries = (await readdir(skillsRoot, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .sort((left, right) => left.name.localeCompare(right.name));

  const artifacts = [
    {
      label: "project rules",
      source: path.join(repositoryRoot, "presets", "nextjs-fullstack", "SKILL.md"),
      destination: path.join(targetRoot, ".agents", "skills", "project-rules", "SKILL.md"),
    },
    {
      label: "minimal-white design reference",
      source: path.join(repositoryRoot, "docs", "design-system.md"),
      destination: path.join(targetRoot, ".agents", "web-framework", "design-system.md"),
    },
    ...skillEntries.map((entry) => ({
      label: `skill ${entry.name}`,
      source: path.join(skillsRoot, entry.name),
      destination: path.join(targetRoot, ".agents", "skills", entry.name),
    })),
  ];

  const collisions = [];
  for (const artifact of artifacts) {
    if (await pathExists(artifact.destination)) {
      collisions.push(artifact);
    }
  }

  if (collisions.length > 0 && !force) {
    const paths = collisions
      .map((artifact) => `- ${path.relative(targetRoot, artifact.destination)}`)
      .join("\n");
    fail(`Refusing to overwrite existing managed paths:\n${paths}\nRerun with --force to replace only these paths.`);
    return;
  }

  for (const artifact of artifacts) {
    if (force && (await pathExists(artifact.destination))) {
      await rm(artifact.destination, { recursive: true, force: true });
    }

    await mkdir(path.dirname(artifact.destination), { recursive: true });
    await cp(artifact.source, artifact.destination, {
      recursive: true,
      force: false,
      errorOnExist: true,
    });
    console.log(`Installed ${artifact.label}: ${path.relative(targetRoot, artifact.destination)}`);
  }

  console.log(`\nApplied nextjs-fullstack preset to ${targetRoot}`);
}

main().catch((error) => {
  fail(error instanceof Error ? error.message : String(error));
});
