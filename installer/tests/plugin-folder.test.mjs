import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The Claude plugin directory accepts only Markdown, text, JSON, YAML and images from a plugin
// published by an organization it has not verified, so everything executable lives in installer/.
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const PLUGIN = "plugins/pencils-down";
const IMAGE = /\.(png|jpe?g)$/;

const files = () =>
  execFileSync("git", ["ls-files", PLUGIN], { cwd: ROOT, encoding: "utf8" }).split("\n").filter(Boolean);

test("the plugin folder holds only Markdown, JSON and images", () => {
  const refused = files().filter((f) => !/\.(md|json)$/.test(f) && !IMAGE.test(f));
  assert.deepEqual(refused, []);
});

test("no plugin file starts with #!", () => {
  assert.deepEqual(files().filter((f) => readFileSync(join(ROOT, f), "latin1").startsWith("#!")), []);
});

test("the plugin folder has no CLAUDE.md or AGENTS.md", () => {
  assert.deepEqual(files().filter((f) => /(^|\/)(claude|claude\.local|agents)\.md$/i.test(f)), []);
});

test("the plugin's non-image files stay under 500 KiB together", () => {
  const bytes = files().filter((f) => !IMAGE.test(f)).reduce((sum, f) => sum + statSync(join(ROOT, f)).size, 0);
  assert.ok(bytes < 500 * 1024, `${bytes} bytes`);
});

test("the marketplace ships the plugin folder", () => {
  const marketplace = JSON.parse(readFileSync(join(ROOT, ".claude-plugin/marketplace.json"), "utf8"));
  assert.deepEqual(marketplace.plugins.map((p) => p.source), [`./${PLUGIN}`]);
});

const SKILL = readFileSync(join(ROOT, PLUGIN, "skills/init-repo/SKILL.md"), "utf8");

test("init-repo runs the installer from one pinned commit", () => {
  const pins = [...SKILL.matchAll(/pencils-down(?:#|\/contents\/[^?]+\?ref=)([0-9a-f]*)/g)].map((m) => m[1]);
  assert.ok(pins.length >= 4, `${pins.length} pins`);
  assert.equal(new Set(pins).size, 1, pins.join(" "));
  assert.match(pins[0], /^[0-9a-f]{40}$/);
});

test("init-repo calls only the installer's own commands", () => {
  const bins = Object.keys(JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).bin);
  const called = [...SKILL.matchAll(/pencils-down#[0-9a-f]{40} (\S+)/g)].map((m) => m[1]);
  assert.ok(called.length >= 3);
  for (const name of called) assert.ok(bins.includes(name), name);
  assert.doesNotMatch(SKILL, /CLAUDE_PLUGIN_ROOT/);
});
