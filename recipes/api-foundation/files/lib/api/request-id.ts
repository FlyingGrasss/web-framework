import { randomUUID } from "node:crypto";

const safeRequestId = /^[A-Za-z0-9_-]{8,80}$/;

export function createRequestId(inbound: string | null, trustInbound: boolean) {
  if (trustInbound && inbound && safeRequestId.test(inbound)) {
    return inbound;
  }

  return randomUUID();
}
