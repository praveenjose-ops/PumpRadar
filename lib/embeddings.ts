const DIM = 256;

export function hashEmbedding(text: string): number[] {
  const vector = new Array<number>(DIM).fill(0);
  const tokens = text.toLowerCase().split(/[^a-z0-9]+/).filter((token) => token.length > 2);
  for (const token of tokens) {
    let hash = 2166136261;
    for (let i = 0; i < token.length; i += 1) hash = Math.imul(hash ^ token.charCodeAt(i), 16777619);
    const index = Math.abs(hash) % DIM;
    const sign = hash & 1 ? 1 : -1;
    vector[index] = (vector[index] ?? 0) + sign;
  }
  const norm = Math.sqrt(vector.reduce((sum, value) => sum + value * value, 0)) || 1;
  return vector.map((value) => value / norm);
}

export function cosine(left: number[], right: number[]): number {
  const length = Math.min(left.length, right.length);
  let dot = 0;
  let a = 0;
  let b = 0;
  for (let i = 0; i < length; i += 1) {
    const x = left[i] ?? 0;
    const y = right[i] ?? 0;
    dot += x * y;
    a += x * x;
    b += y * y;
  }
  if (a === 0 || b === 0) return 0;
  return dot / Math.sqrt(a * b);
}

export const NEAR_DUPLICATE_COSINE = 0.92;
export const DEDUPE_CANDIDATE_WINDOW = 500;
