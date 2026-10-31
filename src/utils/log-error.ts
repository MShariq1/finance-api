// Never log driver messages, SQL, connection options, or request bodies.
export function logError(context: string, error: unknown) {
  const code = typeof error === 'object' && error !== null && 'code' in error
    ? error.code : undefined;
  console.error(context, {
    code: typeof code === 'string' && /^[A-Z][A-Z0-9_]{0,63}$/.test(code)
      ? code : 'UNKNOWN_ERROR',
  });
}
