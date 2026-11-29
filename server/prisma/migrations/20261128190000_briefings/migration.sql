-- CreateTable
CREATE TABLE "Briefing" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "episodeDate" TIMESTAMP(3) NOT NULL,
    "summary" TEXT NOT NULL,
    "deepDiveTopic" TEXT,
    "durationSeconds" INTEGER,
    "chapters" JSONB,
    "transcript" TEXT NOT NULL,
    "sources" JSONB,
    "status" TEXT NOT NULL DEFAULT 'published',
    "audio" BYTEA NOT NULL,
    "audioMimeType" TEXT NOT NULL DEFAULT 'audio/mp4',
    "audioSizeBytes" INTEGER NOT NULL,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Briefing_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Briefing_slug_key" ON "Briefing"("slug");

-- CreateIndex
CREATE INDEX "Briefing_status_episodeDate_idx" ON "Briefing"("status", "episodeDate");

