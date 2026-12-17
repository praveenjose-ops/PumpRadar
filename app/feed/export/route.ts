import { ensureFixtureData, feed, sourcedProjects } from "@/lib/engine/memory";
import { toCsv, toExcel, type Cell } from "@/lib/export/sheet";
import { formatIst } from "@/lib/time";

export const dynamic = "force-dynamic";

const projectHeaders = ["Project", "Agency", "Stage", "Cost (INR crore)", "Source value", "Source link"];
const scoredHeaders = ["Item", "Type", "Sector", "State", "Organisation", "Value (INR crore)", "Source value", "Score", "Closing (IST)", "Source link"];

export function GET(request: Request) {
  ensureFixtureData();
  const url = new URL(request.url);
  const dataset = url.searchParams.get("dataset") === "scored" ? "scored" : "projects";
  const format = url.searchParams.get("format") === "csv" ? "csv" : "xls";
  const query = Object.fromEntries(url.searchParams.entries());
  const headers = dataset === "projects" ? projectHeaders : scoredHeaders;
  const rows: Cell[][] = dataset === "projects"
    ? sourcedProjects().map((item) => [item.title, item.org, item.stage, item.valueInrCrore, item.sourceValue, item.url])
    : feed(query, 5000).rows.map((item) => [
      item.title,
      item.kind,
      item.applicationGroupId,
      item.state,
      item.org,
      item.valueInrCrore,
      item.sourceValue,
      item.finalScore,
      formatIst(item.closingAt),
      item.url,
    ]);
  const body = format === "csv" ? toCsv(headers, rows) : toExcel(dataset === "projects" ? "Projects" : "Scored items", headers, rows);
  const filename = `pumpradar-${dataset}.${format === "csv" ? "csv" : "xls"}`;
  return new Response(body, {
    headers: {
      "Content-Type": format === "csv" ? "text/csv; charset=utf-8" : "application/vnd.ms-excel",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
