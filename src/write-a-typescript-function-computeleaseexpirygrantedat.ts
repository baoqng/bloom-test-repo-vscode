// bloom-deps:

function computeLeaseExpiry(grantedAt: Date, ttlSeconds: number): Date {
  if (!(grantedAt instanceof Date) || isNaN(grantedAt.getTime())) {
    throw new TypeError('grantedAt must be a valid Date');
  }
  if (
    typeof ttlSeconds !== 'number' ||
    !Number.isInteger(ttlSeconds) ||
    ttlSeconds <= 0
  ) {
    throw new TypeError('ttlSeconds must be a positive integer');
  }
  return new Date(grantedAt.getTime() + ttlSeconds * 1000);
}

export { computeLeaseExpiry };