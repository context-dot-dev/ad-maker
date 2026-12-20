/** Parse a syntactically safe public HTTP(S) URL; DNS policy is applied separately. */
export function parsePublicHttpUrl(raw: string | URL): URL | null {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  if (url.username || url.password) return null;
  if (url.port && url.port !== (url.protocol === "http:" ? "80" : "443")) return null;

  const hostname = url.hostname.replace(/^\[|\]$/g, "");
  let end = hostname.length;
  while (end > 0 && hostname[end - 1] === ".") end--;
  const normalizedHost = hostname.slice(0, end);
  if (
    !normalizedHost ||
    /^\d+(?:\.\d+){3}$/.test(normalizedHost) ||
    normalizedHost.includes(":") ||
    /^(?:localhost|.*\.(?:localhost|local|internal))$/i.test(normalizedHost)
  ) {
    return null;
  }

  url.hash = "";
  return url;
}
