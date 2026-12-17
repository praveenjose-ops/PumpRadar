export type Sample = {
  y: 0 | 1;
  strong: number;
  medium: number;
  weak: number;
  negative: number;
  hardExclude: number;
};

export type WeightProposal = {
  ready: boolean;
  sampleSize: number;
  coefficients: Record<string, number> | null;
  note: string;
};

/** Suggests coefficient changes from feedback. It does not write the taxonomy. */
export function proposeWeights(samples: Sample[]): WeightProposal {
  if (samples.length < 8) {
    return { ready: false, sampleSize: samples.length, coefficients: null, note: "Need at least 8 feedback labels before a proposal." };
  }
  const names = ["bias", "strong", "medium", "weak", "negative", "hardExclude"] as const;
  let w = [0, 0, 0, 0, 0, 0];
  const lr = 0.05;
  for (let epoch = 0; epoch < 200; epoch += 1) {
    for (const sample of samples) {
      const x = [1, sample.strong, sample.medium, sample.weak, sample.negative, sample.hardExclude];
      const z = x.reduce((sum, value, i) => sum + value * (w[i] ?? 0), 0);
      const p = 1 / (1 + Math.exp(-Math.max(-20, Math.min(20, z))));
      const err = p - sample.y;
      w = w.map((value, i) => value - lr * err * (x[i] ?? 0));
    }
  }
  const coefficients: Record<string, number> = {};
  names.forEach((name, i) => {
    coefficients[name] = Number((w[i] ?? 0).toFixed(4));
  });
  return {
    ready: true,
    sampleSize: samples.length,
    coefficients,
    note: "Proposal only. Taxonomy weights stay in config/pd_taxonomy.yaml until someone edits that file.",
  };
}
