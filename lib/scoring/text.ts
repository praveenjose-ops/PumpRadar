/** Case-insensitive phrase match. A trailing s is accepted either way. Each caller counts a keyword once. */
export function phraseMatches(text: string, phrase: string): boolean {
  const forms = new Set<string>();
  const base = phrase.trim().toLowerCase();
  if (!base) return false;
  forms.add(base);
  if (base.endsWith("s") && base.length > 3) forms.add(base.slice(0, -1));
  else forms.add(`${base}s`);
  return [...forms].some((form) => {
    const escaped = form.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:[^a-z0-9]|$)`, "i").test(text);
  });
}
