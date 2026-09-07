import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));

async function directories(directory) {
  return (await readdir(directory, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

test("GUIDE.md is the external agent entrypoint", async () => {
  const guide = await readFile(path.join(root, "GUIDE.md"), "utf8");
  assert.match(guide, /canonical entrypoint/);
  assert.match(guide, /Start a New Project/);
  assert.match(guide, /Work in an Existing Project/);
  assert.match(guide, /Select One Admin Mode/);
  assert.match(guide, /Prompt Examples/);
});

test("recipe manifests reference existing skills and files", async () => {
  const recipeRoot = path.join(root, "recipes");
  const skillNames = new Set(await directories(path.join(root, ".agents", "skills")));
  const recipeNames = await directories(recipeRoot);
  const manifests = new Map();

  for (const recipeName of recipeNames) {
    const manifestPath = path.join(recipeRoot, recipeName, "recipe.json");
    const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
    manifests.set(recipeName, manifest);

    assert.equal(manifest.name, recipeName);
    assert.match(manifest.name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(["foundation", "reference", "production-tested"].includes(manifest.status));
    assert.ok(Array.isArray(manifest.limitations) && manifest.limitations.length > 0);

    for (const skill of manifest.skills) {
      assert.ok(skillNames.has(skill), `${recipeName} references missing skill ${skill}`);
    }
    for (const relativeFile of manifest.files) {
      assert.ok(
        await exists(path.join(recipeRoot, recipeName, relativeFile)),
        `${recipeName} references missing file ${relativeFile}`,
      );
    }
  }

  for (const [recipeName, manifest] of manifests) {
    for (const conflict of manifest.conflicts) {
      assert.ok(manifests.has(conflict), `${recipeName} conflicts with missing recipe ${conflict}`);
      assert.ok(
        manifests.get(conflict).conflicts.includes(recipeName),
        `${recipeName} and ${conflict} must declare a symmetric conflict`,
      );
    }
  }
});

test("registry items are unique and reference existing source", async () => {
  const registry = JSON.parse(await readFile(path.join(root, "registry", "registry.json"), "utf8"));
  const names = new Set();
  const targets = new Set();

  for (const item of registry.items) {
    assert.match(item.name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(!names.has(item.name), `duplicate registry item ${item.name}`);
    names.add(item.name);

    for (const file of item.files) {
      assert.ok(await exists(path.join(root, file.path)), `${item.name} source is missing: ${file.path}`);
      assert.ok(!targets.has(file.target), `duplicate registry target ${file.target}`);
      targets.add(file.target);
    }
  }

  for (const item of registry.items) {
    for (const dependency of item.registryDependencies ?? []) {
      assert.ok(names.has(dependency), `${item.name} references missing registry item ${dependency}`);
    }
  }
});

test("public recipes contain no obvious embedded credentials", async () => {
  const recipeRoot = path.join(root, "recipes");
  const suspiciousValue = /(?:gh[opsu]_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9_-]{20,}|postgres(?:ql)?:\/\/[^\s]+:[^\s]+@|redis(?:s)?:\/\/[^\s]+@)/;

  async function scan(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const filePath = path.join(directory, entry.name);
      if (entry.isDirectory()) await scan(filePath);
      else assert.doesNotMatch(await readFile(filePath, "utf8"), suspiciousValue, filePath);
    }
  }

  await scan(recipeRoot);
});
