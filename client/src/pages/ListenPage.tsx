import { Link } from "react-router-dom";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EpisodePlayer } from "@/components/listen/EpisodePlayer";
import { formatDuration, useBriefings } from "@/hooks/useBriefings";
import { formatUtcDate } from "@/lib/utils";

const dateOf = (iso: string) => formatUtcDate(iso, { year: "numeric", month: "long", day: "numeric" });

export function ListenPage() {
  const { data: episodes, isLoading } = useBriefings();
  const [latest, ...older] = episodes ?? [];

  return (
    <PageContainer>
      <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">Mandate Weekly</p>
      <h1 className="mt-1 text-3xl font-semibold text-balance">The decisions that shape your city, in twenty minutes</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Rent, buses, schools and taxes are mostly decided at city hall. Each week we pick out what changed in
        cities across the English-speaking world, who's behind it, and whether it's working, then take one story
        apart properly. No jargon, no side-taking, and every claim linked to its source.
      </p>

      {isLoading && <p className="mt-10 text-muted-foreground">Loading episodes…</p>}
      {!isLoading && !latest && (
        <Card className="mt-10">
          <CardContent className="py-8 text-muted-foreground">The first episode is on its way. Check back on Sunday.</CardContent>
        </Card>
      )}

      {latest && (
        <section className="mt-10" aria-labelledby="latest-episode">
          <Card>
            <CardHeader className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <Badge variant="secondary">Latest episode</Badge>
                <span>{dateOf(latest.episodeDate)}</span>
                {latest.durationSeconds && <span>· {formatDuration(latest.durationSeconds)}</span>}
              </div>
              <CardTitle id="latest-episode" className="text-2xl text-balance">
                <Link to={`/listen/${latest.slug}`} className="hover:underline">
                  {latest.title}
                </Link>
              </CardTitle>
              <p className="max-w-2xl text-muted-foreground">{latest.summary}</p>
              {latest.deepDiveTopic && (
                <p className="text-sm">
                  <span className="text-muted-foreground">Deep dive:</span> {latest.deepDiveTopic}
                </p>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              <EpisodePlayer slug={latest.slug} chapters={latest.chapters} />
              <Link to={`/listen/${latest.slug}`} className="inline-block text-sm font-medium hover:underline">
                Read the transcript and sources →
              </Link>
            </CardContent>
          </Card>
        </section>
      )}

      {older.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold">Earlier episodes</h2>
          <div className="mt-4 space-y-3">
            {older.map((e) => (
              <Link key={e.slug} to={`/listen/${e.slug}`} className="block">
                <Card className="transition-colors hover:border-foreground/30">
                  <CardHeader>
                    <p className="text-xs text-muted-foreground">
                      {dateOf(e.episodeDate)}
                      {e.durationSeconds ? ` · ${formatDuration(e.durationSeconds)}` : ""}
                    </p>
                    <CardTitle className="text-lg">{e.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">{e.summary}</CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}

      <p className="mt-12 max-w-2xl text-xs text-muted-foreground">
        Mandate Weekly is researched and written with AI assistance and read by synthetic voices. Every story links
        to its sources on the episode page. Spot a mistake? Tell us through the Contribute page.
      </p>
    </PageContainer>
  );
}
