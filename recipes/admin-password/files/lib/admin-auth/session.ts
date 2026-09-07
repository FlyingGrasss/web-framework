import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export type AdminSession = {
  v: 1;
  sub: "admin";
  sid: string;
  iat: number;
  exp: number;
  sv: string;
};

function decodeSecret(value: string) {
  const secret = Buffer.from(value, "base64url");
  if (secret.byteLength < 32 || secret.toString("base64url") !== value) {
    throw new Error("ADMIN_SESSION_SECRET must be canonical base64url with at least 32 decoded bytes.");
  }
  return secret;
}

function signature(message: string, secret: Buffer) {
  return createHmac("sha256", secret).update(message).digest();
}

export function createAdminSessionToken(input: {
  secret: string;
  sessionVersion: string;
  ttlSeconds: number;
  nowSeconds?: number;
}) {
  if (!Number.isSafeInteger(input.ttlSeconds) || input.ttlSeconds < 300 || input.ttlSeconds > 43_200) {
    throw new Error("Admin session TTL must be between 5 minutes and 12 hours.");
  }
  const now = input.nowSeconds ?? Math.floor(Date.now() / 1000);
  const claims: AdminSession = {
    v: 1,
    sub: "admin",
    sid: randomBytes(32).toString("base64url"),
    iat: now,
    exp: now + input.ttlSeconds,
    sv: input.sessionVersion,
  };
  const payload = Buffer.from(JSON.stringify(claims)).toString("base64url");
  const message = `v1.${payload}`;
  return `${message}.${signature(message, decodeSecret(input.secret)).toString("base64url")}`;
}

export function verifyAdminSessionToken(input: {
  token: string;
  secret: string;
  sessionVersion: string;
  maximumTtlSeconds: number;
  nowSeconds?: number;
}) {
  if (input.token.length > 2_048) return null;
  const [version, payload, encodedSignature, ...extra] = input.token.split(".");
  if (version !== "v1" || !payload || !encodedSignature || extra.length > 0) return null;

  const received = Buffer.from(encodedSignature, "base64url");
  if (received.byteLength !== 32 || received.toString("base64url") !== encodedSignature) return null;
  const message = `${version}.${payload}`;
  const expected = signature(message, decodeSecret(input.secret));
  if (!timingSafeEqual(received, expected)) return null;

  let claims: unknown;
  try {
    const decoded = Buffer.from(payload, "base64url");
    if (decoded.toString("base64url") !== payload) return null;
    claims = JSON.parse(decoded.toString("utf8"));
  } catch {
    return null;
  }

  if (!claims || typeof claims !== "object") return null;
  const value = claims as Record<string, unknown>;
  if (Object.keys(value).sort().join(",") !== "exp,iat,sid,sub,sv,v") return null;
  if (value.v !== 1 || value.sub !== "admin" || value.sv !== input.sessionVersion) return null;
  if (typeof value.sid !== "string" || !/^[A-Za-z0-9_-]{43}$/.test(value.sid)) return null;
  if (!Number.isSafeInteger(value.iat) || !Number.isSafeInteger(value.exp)) return null;

  const now = input.nowSeconds ?? Math.floor(Date.now() / 1000);
  const iat = value.iat as number;
  const exp = value.exp as number;
  if (iat > now + 60 || exp <= now || exp <= iat || exp - iat > input.maximumTtlSeconds) return null;

  return value as AdminSession;
}
