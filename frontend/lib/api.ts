const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE || "http://localhost:5000";

export function apiUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${API_BASE}${path.startsWith("/") ? path : `/${path}`}`;
}

