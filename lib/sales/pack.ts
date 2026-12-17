import { allows, type Role } from "@/lib/auth/roles";
import { ensureFixtureData, feed } from "@/lib/engine/memory";
import { industryBriefs, upcomingBriefs } from "@/lib/markets/briefs";
import { families, marketSections, presentations, specifications } from "./library";

export function libraryPack(role: Role) {
  ensureFixtureData();
  return {
    savedAt: new Date().toISOString(),
    role,
    presentations: allows(role, "presentations") ? presentations : [],
    specifications: allows(role, "specifications") ? specifications : [],
    families: allows(role, "families") ? families : [],
    industries: allows(role, "industries")
      ? [...industryBriefs, ...upcomingBriefs].map((brief) => ({
        id: brief.id,
        name: brief.name,
        summary: brief.summary,
        highlights: brief.highlights,
        takeaways: brief.takeaways,
      }))
      : [],
    market: allows(role, "market")
      ? {
        sections: marketSections,
        items: feed({ minScore: "0" }).rows.map((item) => ({
          id: item.id,
          title: item.title,
          kind: item.kind,
          state: item.state,
          stage: item.stage,
          org: item.org,
          valueInrCrore: item.valueInrCrore,
          finalScore: item.finalScore,
          body: item.body,
          url: item.url,
        })),
      }
      : null,
  };
}
