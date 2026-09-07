export async function measure<T>(operation: () => Promise<T>) {
  const startedAt = performance.now();
  try {
    return {
      ok: true as const,
      value: await operation(),
      durationMs: Math.round((performance.now() - startedAt) * 100) / 100,
    };
  } catch (error) {
    return {
      ok: false as const,
      error,
      durationMs: Math.round((performance.now() - startedAt) * 100) / 100,
    };
  }
}
