import { Link, useParams } from "react-router-dom";
import { PageContainer } from "@/components/layout/PageContainer";
import { EpisodePlayer } from "@/components/listen/EpisodePlayer";
import { formatDuration, useBriefing } from "@/hooks/useBriefings";
import { formatUtcDate } from "@/lib/utils";

const SPEAKER = /^(HOST|ANALYST):\s*/;

/** Renders the speaker-tagged script as a readable transcript: "## " lines become chapter headings. */
function Transcript({ text }: { text: string }) {
  const blocks: { kind: "heading" | "line"; speaker?: string; text: string }[] = [];
  let speaker: string | undefined;
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("## ")) {
      blocks.push({ kind: "heading", text: line.slice(3) });
      continue;
    }
    const m = SPEAKER.exec(line);
    if (m) speaker = m[1] === "HOST" ? "Host" : "Analyst";
    const body = line.replace(SPEAKER, "");
    const prev = blocks[blocks.length - 1];
    if (!m && prev?.kind === "line" && prev.speaker === speaker) prev.text += ` ${body}`;
    else blocks.push({ kind: "line", speaker, text: body });
  }
  return (
    <div className="space-y-4">
      {blocks.map((b, i) =>
        b.kind === "heading" ? (
          <h3 key={i} className="pt-4 text-lg font-semibold">
            {b.text}
          </h3>
        ) : (
          <p key={i} className="max-w-[68ch] leading-relaxed">
            {b.speaker && <span className="mr-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{b.speaker}</span>}
            {b.text}
          </p>
        )
      )}
    </div>
  );
}

export function EpisodePage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: episode, isLoading } = useBriefing(slug);

  if (isLoading) return <PageContainer><p className="text-muted-foreground">Loading…</p></PageContainer>;
  if (!episode) return <PageContainer><p className="text-muted-foreground">Episode not found.</p></PageContainer>;

  return (
    <PageContainer>
      <Link to="/listen" className="text-sm text-muted-foreground hover:underline">
        ← All episodes
      </Link>
      <p className="mt-4 text-sm text-muted-foreground">
        Mandate Weekly · {formatUtcDate(episode.episodeDate, { year: "numeric", month: "long", day: "numeric" })}
        {episode.durationSeconds ? ` · ${formatDuration(episode.durationSeconds)}` : ""}
      </p>
      <h1 className="mt-1 text-3xl font-semibold text-balance">{episode.title}</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{episode.summary}</p>

      <section className="mt-8 max-w-3xl">
        <EpisodePlayer slug={episode.slug} chapters={episode.chapters} />
      </section>

      {episode.sources && episode.sources.length > 0 && (
        <section className="mt-10 max-w-3xl">
          <h2 className="text-xl font-semibold">Sources</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
            {episode.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer" className="hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10 max-w-3xl">
        <h2 className="text-xl font-semibold">Transcript</h2>
        <div className="mt-4">
          <Transcript text={episode.transcript} />
        </div>
      </section>
    </PageContainer>
  );
}
