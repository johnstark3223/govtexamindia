const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parts(iso: string): [number, number, number] {
  const [y, m, d] = iso.split("-").map(Number);
  return [y ?? 0, m ?? 1, d ?? 1];
}

/** "2026-12-24" -> "24 Dec 2026". Timezone-free so server and browser agree. */
export function formatDate(iso: string): string {
  const [y, m, d] = parts(iso);
  return `${d} ${MONTHS[m - 1] ?? ""} ${y}`;
}

/** Whole days from today's calendar date to the given date; 0 on the day itself, negative after. */
export function daysLeft(iso: string, today: Date): number {
  const [y, m, d] = parts(iso);
  const target = Date.UTC(y, m - 1, d);
  const now = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((target - now) / 86_400_000);
}
