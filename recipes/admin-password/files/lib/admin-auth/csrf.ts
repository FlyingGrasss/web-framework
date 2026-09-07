import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

function decodeSecret(value: string) {
  const secret = Buffer.from(value, "base64url");
  if (secret.byteLength < 32 || secret.toString("base64url") !== value) {
    throw new Error("ADMIN_CSRF_SECRET must be canonical base64url with at least 32 decoded bytes.");
  }
  return secret;
}

function sign(sessionId: string, nonce: string, secret: Buffer) {
  return createHmac("sha256", secret).update(`csrf:v1:${sessionId}:${nonce}`).digest();
}

export function createCsrfToken(sessionId: string, encodedSecret: string) {
  const nonce = randomBytes(24).toString("base64url");
  const signature = sign(sessionId, nonce, decodeSecret(encodedSecret)).toString("base64url");
  return `${nonce}.${signature}`;
}

export function verifyCsrfToken(sessionId: string, token: string, encodedSecret: string) {
  if (token.length > 256) return false;
  const [nonce, encodedSignature, ...extra] = token.split(".");
  if (!nonce || !encodedSignature || extra.length > 0 || !/^[A-Za-z0-9_-]{32}$/.test(nonce)) return false;
  const received = Buffer.from(encodedSignature, "base64url");
  if (received.byteLength !== 32 || received.toString("base64url") !== encodedSignature) return false;
  return timingSafeEqual(received, sign(sessionId, nonce, decodeSecret(encodedSecret)));
}
