import { inngest } from "./client";
import { runFixturePipeline } from "../engine/memory";

export const weeklyBrief = inngest.createFunction(
  { id: "weekly-brief", retries: 3 },
  { cron: "TZ=Asia/Kolkata 0 8 * * 1" },
  async () => runFixturePipeline(),
);

export const functions = [weeklyBrief];
