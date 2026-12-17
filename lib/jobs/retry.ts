import { captureError } from "../monitor";

export async function withRetry<T>(label: string, fn: () => Promise<T>, attempts = 3): Promise<T> {
  let last: unknown;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await fn();
    } catch (error) {
      last = error;
      if (attempt === attempts) break;
    }
  }
  const message = last instanceof Error ? last.message : String(last);
  await captureError(last, { label, attempts });
  throw new Error(`${label} failed after ${attempts} attempts: ${message}`);
}
