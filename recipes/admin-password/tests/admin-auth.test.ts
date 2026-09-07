import assert from "node:assert/strict";
import { scrypt, type ScryptOptions } from "node:crypto";
import test from "node:test";
import { createCsrfToken, verifyCsrfToken } from "../files/lib/admin-auth/csrf.ts";
import { assertTrustedAdminOrigin, OriginError } from "../files/lib/admin-auth/origin.ts";
import { parsePasswordHash, verifyAdminPassword } from "../files/lib/admin-auth/password.ts";
import { createAdminSessionToken, verifyAdminSessionToken } from "../files/lib/admin-auth/session.ts";

function scryptAsync(password: string, salt: Buffer, keyLength: number, options: ScryptOptions) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, keyLength, options, (error, derivedKey) => {
      if (error) reject(error);
      else resolve(derivedKey);
    });
  });
}
const sessionSecret = Buffer.alloc(32, 7).toString("base64url");
const csrfSecret = Buffer.alloc(32, 9).toString("base64url");

async function testPasswordHash(password: string) {
  const salt = Buffer.alloc(16, 3);
  const derived = await scryptAsync(password, salt, 32, { N: 32_768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
  return `scrypt:v1:32768:8:1:${salt.toString("base64url")}:${derived.toString("base64url")}`;
}

test("verifies a versioned scrypt hash and rejects a wrong password", async () => {
  const encoded = await testPasswordHash("correct horse battery staple");
  assert.equal(await verifyAdminPassword("correct horse battery staple", encoded), true);
  assert.equal(await verifyAdminPassword("wrong password", encoded), false);
  assert.throws(() => parsePasswordHash(encoded.replace("scrypt:v1", "scrypt:v2")));
});

test("rejects tampered, expired, and old-version sessions", () => {
  const token = createAdminSessionToken({
    secret: sessionSecret,
    sessionVersion: "4",
    ttlSeconds: 1_800,
    nowSeconds: 10_000,
  });

  assert.ok(verifyAdminSessionToken({ token, secret: sessionSecret, sessionVersion: "4", maximumTtlSeconds: 1_800, nowSeconds: 10_100 }));
  assert.equal(verifyAdminSessionToken({ token: `${token}x`, secret: sessionSecret, sessionVersion: "4", maximumTtlSeconds: 1_800, nowSeconds: 10_100 }), null);
  assert.equal(verifyAdminSessionToken({ token, secret: sessionSecret, sessionVersion: "5", maximumTtlSeconds: 1_800, nowSeconds: 10_100 }), null);
  assert.equal(verifyAdminSessionToken({ token, secret: sessionSecret, sessionVersion: "4", maximumTtlSeconds: 1_800, nowSeconds: 11_800 }), null);
});

test("binds CSRF tokens to one session", () => {
  const token = createCsrfToken("session-a", csrfSecret);
  assert.equal(verifyCsrfToken("session-a", token, csrfSecret), true);
  assert.equal(verifyCsrfToken("session-b", token, csrfSecret), false);
  assert.equal(verifyCsrfToken("session-a", `${token}x`, csrfSecret), false);
});

test("requires an exact same origin", () => {
  const valid = new Request("https://admin.example.com/action", {
    method: "POST",
    headers: { origin: "https://admin.example.com", "sec-fetch-site": "same-origin" },
  });
  assert.doesNotThrow(() => assertTrustedAdminOrigin(valid, "https://admin.example.com"));

  const suffixAttack = new Request("https://admin.example.com/action", {
    method: "POST",
    headers: { origin: "https://admin.example.com.attacker.test", "sec-fetch-site": "cross-site" },
  });
  assert.throws(() => assertTrustedAdminOrigin(suffixAttack, "https://admin.example.com"), OriginError);
});
