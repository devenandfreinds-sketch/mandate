import { Router } from "express";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { ApiError } from "../middleware/errorHandler.js";
import { prisma } from "../db.js";

/** Public "Mandate Weekly" episodes for the Listen tab (docs/LISTEN.md). Drafts are never served. */
export const briefingsRouter = Router();

// Everything except the audio bytes, which can be several megabytes per row.
const META = {
  slug: true,
  title: true,
  episodeDate: true,
  summary: true,
  deepDiveTopic: true,
  durationSeconds: true,
  chapters: true,
  sources: true,
  publishedAt: true,
} as const;

briefingsRouter.get(
  "/",
  asyncHandler(async (_req, res) => {
    const data = await prisma.briefing.findMany({
      where: { status: "published" },
      select: META,
      orderBy: { episodeDate: "desc" },
    });
    res.json({ data });
  })
);

briefingsRouter.get(
  "/:slug",
  asyncHandler(async (req, res) => {
    const data = await prisma.briefing.findFirst({
      where: { slug: req.params.slug, status: "published" },
      select: { ...META, transcript: true },
    });
    if (!data) throw ApiError.notFound(`Episode "${req.params.slug}" not found`);
    res.json({ data });
  })
);

/**
 * Streams the episode audio. Browsers (Safari and iOS especially) need HTTP Range support to seek
 * and often to play at all, so single byte ranges are answered with 206.
 */
briefingsRouter.get(
  "/:slug/audio",
  asyncHandler(async (req, res) => {
    const row = await prisma.briefing.findFirst({
      where: { slug: req.params.slug, status: "published" },
      select: { audio: true, audioMimeType: true },
    });
    if (!row) throw ApiError.notFound(`Episode "${req.params.slug}" not found`);
    const buf = Buffer.from(row.audio);
    const size = buf.length;
    res.setHeader("Accept-Ranges", "bytes");
    res.setHeader("Content-Type", row.audioMimeType);
    res.setHeader("Cache-Control", "public, max-age=86400");

    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? "");
    if (!range || (range[1] === "" && range[2] === "")) {
      res.setHeader("Content-Length", size);
      res.end(buf);
      return;
    }
    let start: number;
    let end: number;
    if (range[1] === "") {
      // Suffix range: the last N bytes.
      start = Math.max(0, size - Number(range[2]));
      end = size - 1;
    } else {
      start = Number(range[1]);
      end = range[2] === "" ? size - 1 : Math.min(Number(range[2]), size - 1);
    }
    if (start >= size || start > end) {
      res.status(416).setHeader("Content-Range", `bytes */${size}`).end();
      return;
    }
    res.status(206);
    res.setHeader("Content-Range", `bytes ${start}-${end}/${size}`);
    res.setHeader("Content-Length", end - start + 1);
    res.end(buf.subarray(start, end + 1));
  })
);
