import { AsyncLocalStorage } from "node:async_hooks";
import { randomUUID } from "node:crypto";

export type RequestContext = {
  requestId: string;
  route?: string;
  traceId?: string;
  spanId?: string;
};

const storage = new AsyncLocalStorage<RequestContext>();

export function runWithRequestContext<T>(context: Partial<RequestContext>, operation: () => T) {
  return storage.run({ requestId: context.requestId ?? randomUUID(), ...context }, operation);
}

export function getRequestContext() {
  return storage.getStore();
}
