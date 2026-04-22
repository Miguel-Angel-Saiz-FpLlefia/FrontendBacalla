const envApiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

export function getApiBaseUrl() {
  if (!envApiBaseUrl) {
    throw new Error(
      "Missing NEXT_PUBLIC_API_BASE_URL. Configure it in .env.local or in Vercel variables.",
    );
  }

  return envApiBaseUrl.replace(/\/+$/, "");
}

export function buildApiUrl(path: string) {
  const baseUrl = getApiBaseUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  if (baseUrl.endsWith("/api") && normalizedPath.startsWith("/api/")) {
    return `${baseUrl}${normalizedPath.slice(4)}`;
  }

  if (baseUrl.endsWith("/api") && normalizedPath === "/api") {
    return baseUrl;
  }

  return `${baseUrl}${normalizedPath}`;
}
