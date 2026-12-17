export async function captureError(error: unknown, extra: Record<string, unknown>): Promise<void> {
  const dsn = process.env.SENTRY_DSN;
  if (!dsn) return;
  try {
    const Sentry = await import("@sentry/node");
    if (!Sentry.getClient()) {
      Sentry.init({ dsn, tracesSampleRate: 0.1 });
    }
    Sentry.captureException(error, { extra });
  } catch {
    // Monitoring must not take the pipeline down.
  }
}
