import { PublicApiError } from "./errors.ts";

export type SafeParser<T> = {
  safeParse(value: unknown):
    | { success: true; data: T }
    | { success: false; error?: unknown };
};

export async function readValidatedJson<T>(
  request: Request,
  parser: SafeParser<T>,
  maximumBytes = 32_768,
): Promise<T> {
  const contentType = request.headers.get("content-type")?.split(";", 1)[0]?.trim();
  if (contentType !== "application/json") {
    throw new PublicApiError(415, "UNSUPPORTED_MEDIA_TYPE", "Expected an application/json request.");
  }

  const declaredLength = request.headers.get("content-length");
  if (declaredLength) {
    const bytes = Number(declaredLength);
    if (!Number.isSafeInteger(bytes) || bytes < 0 || bytes > maximumBytes) {
      throw new PublicApiError(413, "PAYLOAD_TOO_LARGE", "The request body is too large.");
    }
  }

  const text = await request.text();
  if (new TextEncoder().encode(text).byteLength > maximumBytes) {
    throw new PublicApiError(413, "PAYLOAD_TOO_LARGE", "The request body is too large.");
  }

  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    throw new PublicApiError(400, "INVALID_JSON", "The request body is not valid JSON.");
  }

  const result = parser.safeParse(value);
  if (!result.success) {
    throw new PublicApiError(400, "INVALID_INPUT", "The request data is invalid.");
  }

  return result.data;
}
