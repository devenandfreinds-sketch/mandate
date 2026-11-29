import "dotenv/config";
import type { AddressInfo } from "node:net";
import type { Server } from "node:http";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createApp } from "../app.js";
import { prisma } from "../db.js";
import { cleanTranscript } from "../scripts/importBriefing.js";

/** Listen tab API tests, against the LOCAL database only. Rows use the "zz-test-" slug prefix. */
const isLocalDb = /@(localhost|127\.0\.0\.1)[:/]/.test(process.env.DATABASE_URL ?? "");
const PUB = "zz-test-published";
const DRAFT = "zz-test-draft";
const AUDIO = Buffer.from(Array.from({ length: 1000 }, (_, i) => i % 256));

describe("cleanTranscript", () => {
  it("turns chapter markers into headings and drops pause markers", () => {
    expect(cleanTranscript("CHAPTER: Intro\nHOST: Hello.\n[pause]\n\n\n\nANALYST: Hi.")).toBe(
      "## Intro\nHOST: Hello.\n\nANALYST: Hi."
    );
  });
});

describe.skipIf(!isLocalDb)("Briefings API", () => {
  let server: Server;
  let base: string;

  const row = (slug: string, status: string) => ({
    slug,
    title: slug,
    episodeDate: new Date("2026-11-29T12:00:00Z"),
    summary: "Test episode",
    transcript: "HOST: Hello.",
    status,
    audio: AUDIO,
    audioSizeBytes: AUDIO.length,
  });

  beforeAll(async () => {
    await prisma.briefing.deleteMany({ where: { slug: { startsWith: "zz-test-" } } });
    await prisma.briefing.create({ data: row(PUB, "published") });
    await prisma.briefing.create({ data: row(DRAFT, "draft") });
    server = createApp().listen(0);
    base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/v1/briefings`;
  });

  afterAll(async () => {
    await prisma.briefing.deleteMany({ where: { slug: { startsWith: "zz-test-" } } });
    server?.close();
  });

  it("lists published episodes without audio bytes and hides drafts", async () => {
    const body = (await (await fetch(base)).json()) as { data: Record<string, unknown>[] };
    const slugs = body.data.map((b) => b.slug);
    expect(slugs).toContain(PUB);
    expect(slugs).not.toContain(DRAFT);
    expect(body.data[0]).not.toHaveProperty("audio");
  });

  it("returns 404 for a draft episode and its audio", async () => {
    expect((await fetch(`${base}/${DRAFT}`)).status).toBe(404);
    expect((await fetch(`${base}/${DRAFT}/audio`)).status).toBe(404);
  });

  it("serves the full audio, byte ranges, suffix ranges, and rejects bad ranges", async () => {
    const full = await fetch(`${base}/${PUB}/audio`);
    expect(full.status).toBe(200);
    expect(full.headers.get("accept-ranges")).toBe("bytes");
    expect(Buffer.from(await full.arrayBuffer()).equals(AUDIO)).toBe(true);

    const part = await fetch(`${base}/${PUB}/audio`, { headers: { range: "bytes=10-19" } });
    expect(part.status).toBe(206);
    expect(part.headers.get("content-range")).toBe("bytes 10-19/1000");
    expect(Buffer.from(await part.arrayBuffer()).equals(AUDIO.subarray(10, 20))).toBe(true);

    const tail = await fetch(`${base}/${PUB}/audio`, { headers: { range: "bytes=-5" } });
    expect(tail.headers.get("content-range")).toBe("bytes 995-999/1000");

    const open = await fetch(`${base}/${PUB}/audio`, { headers: { range: "bytes=990-" } });
    expect(open.headers.get("content-range")).toBe("bytes 990-999/1000");

    const bad = await fetch(`${base}/${PUB}/audio`, { headers: { range: "bytes=5000-" } });
    expect(bad.status).toBe(416);
  });
});
