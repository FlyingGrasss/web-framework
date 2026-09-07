import { getRequestContext } from "./context.ts";
import { redactTelemetry } from "./redact.ts";

export type LogLevel = "debug" | "info" | "warn" | "error";

export function createLogger(base: Record<string, unknown> = {}) {
  function write(level: LogLevel, message: string, fields: Record<string, unknown> = {}) {
    const record = redactTelemetry({
      timestamp: new Date().toISOString(),
      level,
      message,
      ...base,
      ...getRequestContext(),
      ...fields,
    });
    const line = JSON.stringify(record);
    if (level === "error") console.error(line);
    else if (level === "warn") console.warn(line);
    else console.log(line);
  }

  return {
    debug: (message: string, fields?: Record<string, unknown>) => write("debug", message, fields),
    info: (message: string, fields?: Record<string, unknown>) => write("info", message, fields),
    warn: (message: string, fields?: Record<string, unknown>) => write("warn", message, fields),
    error: (message: string, fields?: Record<string, unknown>) => write("error", message, fields),
  };
}
