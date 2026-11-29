import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { describe, expect, it } from "vitest";

const skills = path.join(import.meta.dirname, "../skills");

/** The frontmatter of a SKILL.md: the YAML block between its first two `---` lines. */
function frontmatter(file: string): Record<string, unknown> {
  const text = readFileSync(file, "utf8");
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!match) throw new Error(`${file} has no frontmatter`);
  const data: unknown = parse(match[1]!);
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    throw new Error(`${file}'s frontmatter is not a mapping`);
  }
  return data as Record<string, unknown>;
}

describe("every shipped SKILL.md has valid frontmatter", () => {
  for (const name of readdirSync(skills)) {
    it(name, () => {
      const meta = frontmatter(path.join(skills, name, "SKILL.md"));
      expect(meta.name).toBe(name);
      expect(meta.name).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(typeof meta.description).toBe("string");
      expect((meta.description as string).length).toBeGreaterThan(0);
      expect((meta.description as string).length).toBeLessThanOrEqual(1024);
      expect(String(meta.version)).toMatch(/^\d{4}\.\d{1,2}\.\d{1,2}\.\d+$/);
    });
  }
});
