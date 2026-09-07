const sensitiveKey = /authorization|cookie|password|secret|token|api[-_]?key|connection|string|email|phone|address|body|prompt/i;
const urlLike = /^https?:\/\//i;

export type RedactionOptions = {
  maximumDepth?: number;
  maximumEntries?: number;
  maximumStringLength?: number;
};

export function redactTelemetry(input: unknown, options: RedactionOptions = {}): unknown {
  const maximumDepth = options.maximumDepth ?? 6;
  const maximumEntries = options.maximumEntries ?? 50;
  const maximumStringLength = options.maximumStringLength ?? 500;
  const seen = new WeakSet<object>();

  function visit(value: unknown, depth: number, key?: string): unknown {
    if (key && sensitiveKey.test(key)) return "[REDACTED]";
    if (value === null || typeof value === "number" || typeof value === "boolean") return value;
    if (typeof value === "bigint") return value.toString();
    if (typeof value === "undefined") return undefined;
    if (typeof value === "string") {
      const normalized = value.replace(/[\r\n\u0000-\u001f]+/g, " ").slice(0, maximumStringLength);
      if (!urlLike.test(normalized)) return normalized;
      try {
        const url = new URL(normalized);
        url.search = "";
        url.hash = "";
        return url.toString();
      } catch {
        return "[INVALID_URL]";
      }
    }
    if (typeof value !== "object") return String(value).slice(0, maximumStringLength);
    if (depth >= maximumDepth) return "[MAX_DEPTH]";
    if (seen.has(value)) return "[CIRCULAR]";
    seen.add(value);

    if (value instanceof Error) {
      return { name: value.name, message: visit(value.message, depth + 1, "message") };
    }

    if (Array.isArray(value)) {
      return value.slice(0, maximumEntries).map((entry) => visit(entry, depth + 1));
    }

    return Object.fromEntries(
      Object.entries(value)
        .slice(0, maximumEntries)
        .map(([entryKey, entryValue]) => [entryKey, visit(entryValue, depth + 1, entryKey)]),
    );
  }

  return visit(input, 0);
}
