export type PublicErrorBody = {
  code: string;
  message: string;
  requestId: string;
};

export class PublicApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly headers: HeadersInit;

  constructor(status: number, code: string, message: string, headers: HeadersInit = {}) {
    super(message);
    this.name = "PublicApiError";
    this.status = status;
    this.code = code;
    this.headers = headers;
  }
}

export function toPublicError(error: unknown, requestId: string) {
  if (error instanceof PublicApiError) {
    return {
      status: error.status,
      headers: error.headers,
      body: { code: error.code, message: error.message, requestId } satisfies PublicErrorBody,
    };
  }

  return {
    status: 500,
    headers: {},
    body: {
      code: "INTERNAL_ERROR",
      message: "The request could not be completed.",
      requestId,
    } satisfies PublicErrorBody,
  };
}
