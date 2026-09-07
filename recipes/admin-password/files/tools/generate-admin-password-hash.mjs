#!/usr/bin/env node

import { randomBytes, scrypt } from "node:crypto";
import process from "node:process";
import { promisify } from "node:util";

const scryptAsync = promisify(scrypt);
const N = 131_072;
const r = 8;
const p = 1;
const keyBytes = 32;

async function readHidden(label) {
  if (!process.stdin.isTTY || typeof process.stdin.setRawMode !== "function") {
    throw new Error("Run this tool in an interactive terminal; passwords are not accepted through command arguments.");
  }

  process.stdout.write(label);
  process.stdin.setRawMode(true);
  process.stdin.resume();
  process.stdin.setEncoding("utf8");

  return new Promise((resolve, reject) => {
    let value = "";
    const cleanup = () => {
      process.stdin.setRawMode(false);
      process.stdin.pause();
      process.stdin.removeListener("data", onData);
      process.stdout.write("\n");
    };
    const onData = (character) => {
      if (character === "\u0003") {
        cleanup();
        reject(new Error("Cancelled."));
      } else if (character === "\r" || character === "\n") {
        cleanup();
        resolve(value);
      } else if (character === "\u007f" || character === "\b") {
        value = value.slice(0, -1);
      } else if (!/\p{Cc}/u.test(character)) {
        value += character;
      }
    };
    process.stdin.on("data", onData);
  });
}

async function main() {
  if (process.argv.length > 2) throw new Error("Do not pass passwords through command arguments.");
  const password = await readHidden("Admin password: ");
  const confirmation = await readHidden("Confirm password: ");
  if (password !== confirmation) throw new Error("Passwords do not match.");
  if (Buffer.byteLength(password, "utf8") < 16) throw new Error("Use a password-manager-generated value of at least 16 UTF-8 bytes.");
  if (Buffer.byteLength(password, "utf8") > 1_024) throw new Error("Password is too long.");

  const salt = randomBytes(16);
  const derived = await scryptAsync(password, salt, keyBytes, {
    N,
    r,
    p,
    maxmem: 256 * 1024 * 1024,
  });

  process.stdout.write(`scrypt:v1:${N}:${r}:${p}:${salt.toString("base64url")}:${derived.toString("base64url")}\n`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
