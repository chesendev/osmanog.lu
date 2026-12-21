/**
 * The picture on the home page, computed from the entries' own dates.
 * Finished: a full arc from opening to closing, ending in a dot. Open: half an arc whose lowest point is today.
 * The axis always runs from the first entry to the day of the build, so the drawing changes with every build.
 */
const DAY = 864e5;
const from = (s: string) => Date.parse(s.length === 7 ? `${s}-01` : s) / DAY;
const until = (s: string) => (s.length === 7 ? Date.UTC(+s.slice(0, 4), +s.slice(5, 7), 0) / DAY : Date.parse(s) / DAY);
const n = (x: number) => +x.toFixed(1);

export interface Arc { title: string; short?: string; opened: string; closed?: string }
export interface Shape { width: number; pad: number; k: number; thin: number; thick: number; dot: number; label: number; gap: number; min: number; short: boolean }
export const wide: Shape = { width: 1440, pad: 40.3, k: 0.13, thin: 4, thick: 11, dot: 10, label: 20, gap: 42, min: 60, short: false };
export const narrow: Shape = { width: 390, pad: 18, k: 0.19, thin: 2, thick: 6, dot: 4.6, label: 14, gap: 32, min: 24, short: true };

export function timeline(list: Arc[], s: Shape, now = Date.now()) {
  const today = Math.floor(now / DAY), start = Math.min(...list.map((e) => from(e.opened)), today - 1);
  const u = (s.width - 2 * s.pad) / (today - start), x = (d: number) => s.pad + (d - start) * u, right = x(today);
  // Many entries need a finer line, otherwise the years clot together.
  const f = list.length > 20 ? 0.6 : 1;
  const closed: { d: string; x: number }[] = [], open: { d: string; y: number; title: string }[] = [];
  for (const e of list) {
    const a = x(from(e.opened));
    if (a > right) continue;
    if (e.closed) {
      const z = Math.max(a, x(Math.min(until(e.closed), today))), r = (z - a) / 2;
      closed.push({ d: r > 0.5 ? `M${n(a)} 0A${n(r)} ${n(r * 2 * s.k)} 0 0 0 ${n(z)} 0` : '', x: n(z) });
    } else {
      const r = Math.max(1, right - a);
      open.push({ d: `M${n(a)} 0A${n(r)} ${n(r * 2 * s.k)} 0 0 0 ${n(right)} ${n(r * 2 * s.k)}`, y: r * 2 * s.k, title: (s.short && e.short) || e.title });
    }
  }
  open.sort((a, b) => a.y - b.y);
  const labels = open.filter((o, i) => o.y >= s.min && !(open[i + 1] && open[i + 1].y - o.y < s.gap)).map((o) => ({ title: o.title, y: n(o.y + s.thick / 2 + s.label) }));
  const height = Math.max(open.at(-1)?.y ?? 0, 40) + s.thick / 2 + s.label + 12;
  // The two ends of the axis. The first sits just inside the opening arc; the last hangs under the dots, clear of them as they move left.
  const first = list.reduce((a, b) => (from(b.opened) < from(a.opened) ? b : a)).opened;
  const ends = { first: `${first.slice(5, 7)}.${first.slice(0, 4)}`, x: n(x(start) + s.thick * 2), y: n(s.label * 0.3), below: n(s.dot * f + s.label) };
  return { closed, open, labels, ends, right: n(right), viewBox: `0 -${s.dot + 6} ${s.width} ${n(height + s.dot + 6)}`, thin: s.thin * f, thick: s.thick * f, dot: s.dot * f };
}
