export type RateLimitDecision = {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds?: number;
};

export type RateLimitInput = {
  namespace: string;
  actorType: "user" | "tenant" | "network" | "global";
  actorId: string;
};

export interface RateLimiter {
  check(input: RateLimitInput): Promise<RateLimitDecision>;
}

export class UnconfiguredRateLimiter implements RateLimiter {
  async check(): Promise<RateLimitDecision> {
    throw new Error("A production rate limiter must be selected explicitly.");
  }
}
