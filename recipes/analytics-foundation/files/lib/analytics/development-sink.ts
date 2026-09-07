import type { AnalyticsAdapter } from "./events.ts";

export function createDevelopmentAnalyticsSink(): AnalyticsAdapter {
  return {
    async capture(event) {
      if (process.env.NODE_ENV === "development") {
        console.info(JSON.stringify({ type: "development_analytics", ...event }));
      }
    },
    reset() {},
  };
}
