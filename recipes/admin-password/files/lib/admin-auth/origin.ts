export class OriginError extends Error {
  constructor() {
    super("The request origin is not allowed.");
    this.name = "OriginError";
  }
}

export function assertTrustedAdminOrigin(request: Request, configuredOrigin: string) {
  const expected = new URL(configuredOrigin).origin;
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");

  if (!origin || origin === "null" || fetchSite === "cross-site") throw new OriginError();

  let actual: string;
  try {
    actual = new URL(origin).origin;
  } catch {
    throw new OriginError();
  }

  if (actual !== expected) throw new OriginError();
}
