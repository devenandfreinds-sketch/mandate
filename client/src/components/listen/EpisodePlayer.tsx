import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { briefingAudioUrl, formatTimestamp, type Chapter } from "@/hooks/useBriefings";

const SPEEDS = [1, 1.25, 1.5, 0.75];

/**
 * Audio player with clickable chapters, so a listener can jump straight to the part they care about.
 * Uses the native <audio> element for playback, which keeps lock-screen and headphone controls working.
 */
export function EpisodePlayer({ slug, chapters }: { slug: string; chapters: Chapter[] | null }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [time, setTime] = useState(0);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    if (audio.current) audio.current.playbackRate = speed;
  }, [speed]);

  const jump = (seconds: number) => {
    const el = audio.current;
    if (!el) return;
    el.currentTime = seconds;
    void el.play().catch(() => undefined);
  };

  const list = chapters ?? [];
  const current = list.reduce((idx, c, i) => (time >= c.startSeconds ? i : idx), -1);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <audio
          ref={audio}
          controls
          preload="metadata"
          src={briefingAudioUrl(slug)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          className="min-w-0 flex-1"
        >
          Your browser can't play this audio.
        </audio>
        <button
          type="button"
          onClick={() => setSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length])}
          className="rounded-md border border-border px-3 py-1.5 text-sm font-medium tabular-nums hover:bg-accent"
          aria-label={`Playback speed ${speed}x, change speed`}
        >
          {speed}x
        </button>
      </div>
      {list.length > 0 && (
        <ol className="divide-y divide-border rounded-lg border border-border">
          {list.map((c, i) => (
            <li key={`${c.title}-${c.startSeconds}`}>
              <button
                type="button"
                onClick={() => jump(c.startSeconds)}
                className={cn(
                  "flex w-full items-baseline gap-3 px-4 py-2.5 text-left text-sm hover:bg-accent",
                  i === current && "bg-accent/60 font-medium"
                )}
              >
                <span className="w-12 shrink-0 tabular-nums text-muted-foreground">{formatTimestamp(c.startSeconds)}</span>
                <span>{c.title}</span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
