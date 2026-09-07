import type { ConsentCategory, ConsentState } from "./consent.ts";

export type AnalyticsScalar = string | number | boolean;
export type AnalyticsProperties = Record<string, AnalyticsScalar>;

export type EventDefinition = {
  category: ConsentCategory;
  allowedProperties: readonly string[];
};

export interface AnalyticsAdapter {
  capture(event: { name: string; schemaVersion: number; eventId?: string; properties: AnalyticsProperties }): Promise<void>;
  reset?(): Promise<void> | void;
}

export function createAnalytics<const Catalog extends Record<string, EventDefinition>>(
  catalog: Catalog,
  adapter: AnalyticsAdapter,
) {
  return {
    async capture<Name extends keyof Catalog & string>(input: {
      name: Name;
      schemaVersion: number;
      eventId?: string;
      properties: AnalyticsProperties;
      consent: ConsentState | null;
    }) {
      const definition = catalog[input.name];
      if (definition.category !== "necessary" && input.consent?.categories[definition.category] !== true) return;

      const unknown = Object.keys(input.properties).filter(
        (property) => !definition.allowedProperties.includes(property),
      );
      if (unknown.length > 0) throw new Error(`Unknown analytics properties: ${unknown.join(", ")}`);

      await adapter.capture({
        name: input.name,
        schemaVersion: input.schemaVersion,
        eventId: input.eventId,
        properties: input.properties,
      });
    },
    async reset() {
      await adapter.reset?.();
    },
  };
}
