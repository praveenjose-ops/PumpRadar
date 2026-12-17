import { phraseMatches } from "./scoring/text";
import type { Taxonomy } from "./taxonomy";

type NewsLike = {
  id: string;
  kind: string;
  title: string;
  body: string;
  url: string | null;
  state: string | null;
  publishedAt: string;
};

export type CompetitionHit = {
  focusId: string;
  label: string;
  competitor: string;
};

export type CompetitionGroup = {
  id: string;
  label: string;
  items: Array<NewsLike & { competitor: string }>;
};

export function classifyCompetition(item: { kind: string; title: string; body: string }, taxonomy: Taxonomy, competitors: string[]): CompetitionHit | null {
  if (item.kind !== "news") return null;
  const text = `${item.title}\n${item.body}`;
  const competitor = competitors.find((name) => phraseMatches(text, name));
  if (!competitor) return null;
  const focus = taxonomy.competition.focus.find((entry) => entry.phrases.some((phrase) => phraseMatches(text, phrase)));
  if (!focus) return null;
  return { focusId: focus.id, label: focus.label, competitor };
}

export function competitionGroups(items: NewsLike[], taxonomy: Taxonomy): CompetitionGroup[] {
  const competitors = taxonomy.watchlists.competitors ?? [];
  const buckets = new Map<string, CompetitionGroup["items"]>(taxonomy.competition.focus.map((focus) => [focus.id, []]));
  for (const item of items) {
    const hit = classifyCompetition(item, taxonomy, competitors);
    if (!hit) continue;
    buckets.get(hit.focusId)?.push({ ...item, competitor: hit.competitor });
  }
  for (const rows of buckets.values()) rows.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return taxonomy.competition.focus.map((focus) => ({ id: focus.id, label: focus.label, items: buckets.get(focus.id) ?? [] }));
}
