export const iso = (d: Date) => d.toISOString().slice(0, 10);

export const dateFmt = (d: Date) =>
  d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "2-digit" });

export const dateFmtLong = (d: Date) =>
  d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "2-digit" });

export const dateFmtShort = (d: Date) =>
  d.toLocaleDateString("en-US", { year: "numeric", month: "short" });

export const truncate = (s: string, n: number) =>
  s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, "") + "…";
