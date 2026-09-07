export type ConsentCategory =
  | "necessary"
  | "aggregate_analytics"
  | "product_analytics"
  | "session_replay";

export type ConsentState = {
  policyVersion: number;
  decidedAt: string;
  categories: Record<ConsentCategory, boolean>;
};

export function hasConsent(state: ConsentState | null, category: ConsentCategory) {
  return category === "necessary" || state?.categories[category] === true;
}
