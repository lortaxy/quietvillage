/** True only for same-site paths such as "/hiking" or "/#book". Rejects "//host", "javascript:", backslashes, whitespace. */
export const isInternalPath = (value) => typeof value === 'string' && /^\/(?!\/)[^\u0000-\u0020\\]*$/.test(value);

/** Converts a location hash ("#book") into a plain element id, or '' if it is empty or malformed. */
export function hashToId(hash) {
  if (typeof hash !== 'string' || hash.length < 2) return '';
  try {
    return decodeURIComponent(hash.slice(1));
  } catch {
    return '';
  }
}
