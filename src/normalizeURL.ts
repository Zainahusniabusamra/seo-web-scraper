// src/normalizeURL.ts
export function normalizeURL(url: string): string {
  try {
    const u = new URL(url);
    let hostPath = u.hostname + u.pathname;
    if (hostPath.endsWith("/")) hostPath = hostPath.slice(0, -1);
    return hostPath;
  } catch {
    return url;
  }
}