import assert from "node:assert/strict";
import test from "node:test";
import { PublicApiError } from "../../recipes/api-foundation/files/lib/api/errors.ts";
import { readValidatedJson } from "../../recipes/api-foundation/files/lib/api/json.ts";
import { createRequestId } from "../../recipes/api-foundation/files/lib/api/request-id.ts";
import { createAnalytics } from "../../recipes/analytics-foundation/files/lib/analytics/events.ts";
import type { ConsentState } from "../../recipes/analytics-foundation/files/lib/analytics/consent.ts";
import { redactTelemetry } from "../../recipes/observability-foundation/files/lib/observability/redact.ts";
import { measure } from "../../recipes/observability-foundation/files/lib/observability/timing.ts";

const consent: ConsentState = {
  policyVersion: 1,
  decidedAt: "2026-09-07T00:00:00.000Z",
  categories: {
    necessary: true,
    aggregate_analytics: true,
    product_analytics: true,
    session_replay: false,
  },
};

test("validates bounded JSON without exposing parser internals", async () => {
  const parser = {
    safeParse(value: unknown) {
      return typeof value === "object" && value !== null && (value as { name?: unknown }).name === "Ada"
        ? ({ success: true, data: value as { name: string } } as const)
        : ({ success: false } as const);
    },
  };

  const valid = new Request("https://example.test/api", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "Ada" }),
  });
  assert.deepEqual(await readValidatedJson(valid, parser), { name: "Ada" });

  const invalidType = new Request("https://example.test/api", {
    method: "POST",
    headers: { "content-type": "text/plain" },
    body: "Ada",
  });
  await assert.rejects(readValidatedJson(invalidType, parser), (error) => {
    assert.ok(error instanceof PublicApiError);
    assert.equal(error.code, "UNSUPPORTED_MEDIA_TYPE");
    return true;
  });
});

test("accepts inbound request IDs only behind an explicit trust decision", () => {
  const inbound = "trusted-ingress-123";
  assert.equal(createRequestId(inbound, true), inbound);
  assert.notEqual(createRequestId(inbound, false), inbound);
});

test("enforces analytics consent and allowlisted properties", async () => {
  const captured: unknown[] = [];
  const analytics = createAnalytics(
    {
      "resource.created": {
        category: "product_analytics",
        allowedProperties: ["resource_type"],
      },
    },
    { async capture(event) { captured.push(event); } },
  );

  await analytics.capture({
    name: "resource.created",
    schemaVersion: 1,
    properties: { resource_type: "document" },
    consent: null,
  });
  assert.equal(captured.length, 0);

  await analytics.capture({
    name: "resource.created",
    schemaVersion: 1,
    properties: { resource_type: "document" },
    consent,
  });
  assert.equal(captured.length, 1);

  await assert.rejects(
    analytics.capture({
      name: "resource.created",
      schemaVersion: 1,
      properties: { email: "not-allowed@example.test" },
      consent,
    }),
    /Unknown analytics properties/,
  );
});

test("redacts nested secrets, sanitizes URLs, and handles cycles", () => {
  const input: Record<string, unknown> = {
    route: "https://example.test/documents/42?token=secret#private",
    nested: { authorization: "Bearer secret", count: 2 },
  };
  input.circular = input;

  const redacted = redactTelemetry(input) as Record<string, unknown>;
  assert.equal(redacted.route, "https://example.test/documents/42");
  assert.deepEqual(redacted.nested, { authorization: "[REDACTED]", count: 2 });
  assert.equal(redacted.circular, "[CIRCULAR]");
  assert.equal((input.nested as { authorization: string }).authorization, "Bearer secret");
});

test("measures success and failure without losing the original result", async () => {
  const success = await measure(async () => 42);
  assert.equal(success.ok, true);
  if (success.ok) assert.equal(success.value, 42);

  const failure = await measure(async () => { throw new Error("failed"); });
  assert.equal(failure.ok, false);
  if (!failure.ok) assert.match(String(failure.error), /failed/);
});
