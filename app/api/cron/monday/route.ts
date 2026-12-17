import { latestBrief, runFixturePipeline } from "@/lib/engine/memory";
import { sendMondayMail } from "@/lib/mail";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("unauthorized", { status: 401 });
  }
  runFixturePipeline();
  const result = await sendMondayMail(latestBrief()?.payload.actions ?? []);
  return Response.json(result);
}
