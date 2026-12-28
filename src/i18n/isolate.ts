const LRI = "\u2066";
const PDI = "\u2069";
const word = "[A-Za-z0-9$@][A-Za-z0-9$%&'.,:/@#_+-]*";
const run = new RegExp(`${word}(?: (?:[/·+&:] )?${word})*(?: \\([A-Za-z0-9 /]+\\))?`, "g");

/**
 * Wraps Latin and number runs ("0 SOL", "Q3 / Q4 2027") in bidi isolates so
 * they keep their own order inside right-to-left sentences.
 */
export function isolate<T>(value: T): T {
  if (typeof value === "string") {
    if (!/[\u0600-\u06FF]/.test(value)) return value;
    return value.replace(run, (m) => {
      const tail = m.match(/[.,:]+$/)?.[0] ?? "";
      const core = tail ? m.slice(0, -tail.length) : m;
      // Short runs stay on one line; a wrapped run would read out of order
      const kept = core.length <= 14 ? core.replace(/ /g, "\u00a0") : core;
      return `${LRI}${kept}${PDI}${tail}`;
    }) as T;
  }
  if (Array.isArray(value)) return value.map(isolate) as T;
  if (value && typeof value === "object")
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, isolate(v)])) as T;
  return value;
}
