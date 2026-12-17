import { z } from "zod";

/** LLM enrichment output. A failed parse retries once, then the row is needs_review. */
export const enrichmentOutputSchema = z.object({
  application_group_id: z.string().nullable(),
  pump_type_id: z.string().nullable(),
  llm_relevance: z.number().nullable(),
  value_band: z.string().nullable(),
});
