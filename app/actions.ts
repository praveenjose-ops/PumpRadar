"use server";

import { redirect } from "next/navigation";
import {
  addFeedback,
  fitFromFeedback,
  importProjectText,
  importTradeText,
  runFixturePipeline,
  saveMapping,
  saveView,
} from "@/lib/engine/memory";

export async function runPipelineAction() {
  runFixturePipeline();
  redirect("/feed");
}

export async function feedbackAction(formData: FormData) {
  const itemId = String(formData.get("itemId") ?? "");
  const label = String(formData.get("label") ?? "") as "relevant" | "not_relevant" | "won" | "lost";
  if (itemId) addFeedback(itemId, label);
  redirect(`/items/${itemId}`);
}

export async function saveViewAction(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const filters: Record<string, string> = {};
  for (const key of ["kind", "application", "state", "pump", "minScore", "withinDays", "sort"]) {
    const value = String(formData.get(key) ?? "");
    if (value) filters[key] = value;
  }
  if (name) saveView(name, filters);
  const params = new URLSearchParams(filters);
  redirect(`/feed?${params.toString()}`);
}

export async function mappingAction(formData: FormData) {
  const sourceKey = String(formData.get("sourceKey") ?? "");
  const mapping: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (key === "sourceKey" || typeof value !== "string" || !value.trim()) continue;
    mapping[key] = value.trim();
  }
  if (sourceKey) saveMapping(sourceKey, mapping);
  redirect("/imports");
}

export async function tradeImportAction(formData: FormData) {
  importTradeText(String(formData.get("csv") ?? ""));
  redirect("/imports");
}

export async function projectImportAction(formData: FormData) {
  importProjectText(String(formData.get("csv") ?? ""));
  redirect("/imports");
}

export async function learnAction() {
  fitFromFeedback();
  redirect("/admin");
}
