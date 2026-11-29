import "dotenv/config";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { prisma } from "../db.js";

/**
 * Imports one "Mandate Weekly" episode into the Listen tab (docs/LISTEN.md).
 *
 * Usage (from server/):
 *   npx tsx src/scripts/importBriefing.ts <episode dir> [--status published|draft]
 * The episode directory holds:
 *   episode.json        {slug, title, episodeDate: "YYYY-MM-DD", summary, deepDiveTopic?, sources: [{label, url}]}
 *   script.txt          the speaker-tagged script the audio was read from (shown as the transcript)
 *   script.chapters.json written by the audio renderer: {durationSeconds, chapters: [{title, startSeconds}]}
 *   audio.m4a           the episode audio
 * Upserts by slug, so re-running replaces the episode. Runs against whatever DATABASE_URL points at:
 * local for preview, production only with the founder's OK.
 */
interface EpisodeMeta {
  slug: string;
  title: string;
  episodeDate: string;
  summary: string;
  deepDiveTopic?: string;
  sources?: { label: string; url: string }[];
}

function read(dir: string, name: string): string {
  const p = path.join(dir, name);
  if (!existsSync(p)) throw new Error(`Missing ${p}`);
  return readFileSync(p, "utf-8");
}

/** Strips renderer-only markers so the transcript reads cleanly. */
export function cleanTranscript(script: string): string {
  return script
    .split("\n")
    .filter((l) => l.trim() !== "[pause]")
    .map((l) => l.replace(/^CHAPTER:\s*(.+)$/, "## $1"))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

async function main() {
  const args = process.argv.slice(2);
  const dir = args[0];
  const statusIdx = args.indexOf("--status");
  const status = statusIdx >= 0 ? args[statusIdx + 1] : "published";
  if (!dir || !["published", "draft"].includes(status ?? "")) {
    throw new Error("Usage: npx tsx src/scripts/importBriefing.ts <episode dir> [--status published|draft]");
  }
  const meta = JSON.parse(read(dir, "episode.json")) as EpisodeMeta;
  for (const k of ["slug", "title", "episodeDate", "summary"] as const) {
    if (!meta[k]) throw new Error(`episode.json is missing "${k}"`);
  }
  if (!/^[a-z0-9-]+$/.test(meta.slug)) throw new Error(`Slug "${meta.slug}" must be lowercase letters, digits and hyphens`);
  const timing = existsSync(path.join(dir, "script.chapters.json"))
    ? (JSON.parse(read(dir, "script.chapters.json")) as { durationSeconds?: number; chapters?: unknown[] })
    : {};
  const audio = readFileSync(path.join(dir, "audio.m4a"));
  const data = {
    title: meta.title,
    episodeDate: new Date(`${meta.episodeDate}T12:00:00Z`),
    summary: meta.summary,
    deepDiveTopic: meta.deepDiveTopic ?? null,
    durationSeconds: timing.durationSeconds ?? null,
    chapters: (timing.chapters ?? []) as object,
    transcript: cleanTranscript(read(dir, "script.txt")),
    sources: (meta.sources ?? []) as object,
    status,
    audio,
    audioMimeType: "audio/mp4",
    audioSizeBytes: audio.length,
    publishedAt: status === "published" ? new Date() : null,
  };
  await prisma.briefing.upsert({ where: { slug: meta.slug }, create: { slug: meta.slug, ...data }, update: data });
  const host = (process.env.DATABASE_URL ?? "").replace(/^.*@([^/:]+).*$/, "$1");
  console.log(`${meta.slug}: ${status}, ${(audio.length / 1e6).toFixed(1)} MB audio, ${timing.durationSeconds ?? "?"}s, database host ${host}`);
}

if (process.argv[1]?.endsWith("importBriefing.ts")) {
  main()
    .catch((err) => {
      console.error(err instanceof Error ? err.message : err);
      process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
}
