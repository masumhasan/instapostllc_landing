/** "2563671522" -> "256-367-1522". Digits only (a leading country code 1 is dropped), at most 10 digits, dashes added as you type. */
export function formatPhone(value: unknown): string {
  let d = String(value ?? "").replace(/\D/g, "");
  if (d.length > 10 && d[0] === "1") d = d.slice(1);
  d = d.slice(0, 10);
  if (d.length > 6) return `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`;
  return d.length > 3 ? `${d.slice(0, 3)}-${d.slice(3)}` : d;
}
