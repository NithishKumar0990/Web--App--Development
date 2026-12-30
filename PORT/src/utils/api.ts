/**
 * Resolves the absolute or relative API URL for the frontend.
 * Handles local dev, trailing slashes, and prevents double "/api/api/" paths
 * when callers pass "/api/..." alongside a base URL that ends with "/api".
 */
export function getApiUrl(endpoint: string): string {
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  let apiBase = (import.meta.env.VITE_API_URL || "").trim().replace(/\/+$/, "");

  if (!apiBase) {
    return cleanEndpoint;
  }

  const isLocalhost =
    apiBase.includes("localhost") ||
    apiBase.includes("127.0.0.1") ||
    apiBase.includes("192.168.") ||
    apiBase.includes("0.0.0.0");

  if (!isLocalhost && !apiBase.endsWith("/api")) {
    apiBase += "/api";
  }

  const normalizedEndpoint =
    apiBase.endsWith("/api") && cleanEndpoint.startsWith("/api/")
      ? cleanEndpoint.slice(4)
      : cleanEndpoint;

  return `${apiBase}${normalizedEndpoint}`;
}
