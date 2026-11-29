import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

/** "Mandate Weekly" episodes for the Listen tab (docs/LISTEN.md). */
export interface Chapter {
  title: string;
  startSeconds: number;
}

export interface BriefingSummary {
  slug: string;
  title: string;
  episodeDate: string;
  summary: string;
  deepDiveTopic: string | null;
  durationSeconds: number | null;
  chapters: Chapter[] | null;
  sources: { label: string; url: string }[] | null;
  publishedAt: string | null;
}

export interface Briefing extends BriefingSummary {
  transcript: string;
}

export function useBriefings() {
  return useQuery({ queryKey: ["briefings"], queryFn: () => api.get<BriefingSummary[]>("/briefings"), staleTime: 5 * 60_000 });
}

export function useBriefing(slug: string | undefined) {
  return useQuery({
    queryKey: ["briefings", slug],
    queryFn: () => api.get<Briefing>(`/briefings/${slug}`),
    enabled: !!slug,
  });
}

export const briefingAudioUrl = (slug: string) => api.url(`/briefings/${slug}/audio`);

export function formatDuration(seconds: number | null): string {
  if (!seconds) return "";
  const m = Math.round(seconds / 60);
  return `${m} min`;
}

export function formatTimestamp(seconds: number): string {
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
