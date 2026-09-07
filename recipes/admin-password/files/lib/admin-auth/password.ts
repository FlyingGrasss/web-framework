import { scrypt, timingSafeEqual, type ScryptOptions } from "node:crypto";

function scryptAsync(password: string, salt: Buffer, keyLength: number, options: ScryptOptions) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, keyLength, options, (error, derivedKey) => {
      if (error) reject(error);
      else resolve(derivedKey);
    });
  });
}
const format = "scrypt:v1";
const expectedKeyBytes = 32;
const minimumSaltBytes = 16;
const maximumPasswordBytes = 1_024;

export type ScryptHash = {
  N: number;
  r: number;
  p: number;
  salt: Buffer;
  expected: Buffer;
};

function decodeBase64Url(value: string, label: string) {
  if (!/^[A-Za-z0-9_-]+$/.test(value)) throw new Error(`Invalid ${label} encoding.`);
  const decoded = Buffer.from(value, "base64url");
  if (decoded.toString("base64url") !== value) throw new Error(`Non-canonical ${label} encoding.`);
  return decoded;
}

export function parsePasswordHash(encoded: string): ScryptHash {
  const [algorithm, version, nValue, rValue, pValue, saltValue, expectedValue, ...extra] = encoded.split(":");
  if (`${algorithm}:${version}` !== format || extra.length > 0) throw new Error("Unsupported admin password hash format.");

  const N = Number(nValue);
  const r = Number(rValue);
  const p = Number(pValue);
  if (!Number.isSafeInteger(N) || N < 32_768 || N > 262_144 || (N & (N - 1)) !== 0) throw new Error("Invalid scrypt N parameter.");
  if (!Number.isSafeInteger(r) || r < 1 || r > 16) throw new Error("Invalid scrypt r parameter.");
  if (!Number.isSafeInteger(p) || p < 1 || p > 4) throw new Error("Invalid scrypt p parameter.");

  const salt = decodeBase64Url(saltValue ?? "", "salt");
  const expected = decodeBase64Url(expectedValue ?? "", "derived key");
  if (salt.byteLength < minimumSaltBytes || expected.byteLength !== expectedKeyBytes) throw new Error("Invalid admin password hash size.");

  return { N, r, p, salt, expected };
}

export async function verifyAdminPassword(password: string, encodedHash: string) {
  if (typeof password !== "string" || Buffer.byteLength(password, "utf8") > maximumPasswordBytes) return false;
  const parsed = parsePasswordHash(encodedHash);
  const requiredMemory = 128 * parsed.N * parsed.r;
  const derived = await scryptAsync(password, parsed.salt, expectedKeyBytes, {
    N: parsed.N,
    r: parsed.r,
    p: parsed.p,
    maxmem: Math.max(requiredMemory * 2, 64 * 1024 * 1024),
  });

  return timingSafeEqual(derived, parsed.expected);
}
