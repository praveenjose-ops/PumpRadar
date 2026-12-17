export type LabeledRow = { score: number; relevant: boolean };

export function precisionRecall(rows: LabeledRow[], threshold: number): { precision: number; recall: number; tp: number; fp: number; fn: number } {
  let tp = 0;
  let fp = 0;
  let fn = 0;
  for (const row of rows) {
    const predicted = row.score >= threshold;
    if (predicted && row.relevant) tp += 1;
    else if (predicted && !row.relevant) fp += 1;
    else if (!predicted && row.relevant) fn += 1;
  }
  return {
    precision: tp + fp === 0 ? 0 : tp / (tp + fp),
    recall: tp + fn === 0 ? 0 : tp / (tp + fn),
    tp,
    fp,
    fn,
  };
}
