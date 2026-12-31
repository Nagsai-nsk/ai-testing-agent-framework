/** Parse "$29.99" / "Item total: $39.98" into cents to avoid float drift. */
export function toCents(text: string): number {
  const m = text.replace(/,/g, '').match(/-?\d+\.\d{2}/);
  if (!m) throw new Error(`No money amount in: ${text}`);
  return Math.round(parseFloat(m[0]) * 100);
}
export const taxCents = (subtotalCents: number, rate = 0.08) => Math.round(subtotalCents * rate);
