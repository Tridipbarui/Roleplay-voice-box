import axios from "axios";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

/** Derives the roleplay WebSocket base URL from API_BASE_URL (swap the
 * http(s) scheme for ws(s), same host/path) rather than requiring a
 * second env var to stay in sync with it. */
export function getRoleplaySocketUrl(sessionId: string): string {
  const wsBaseUrl = API_BASE_URL.replace(/^http/, "ws");
  return `${wsBaseUrl}/ws/roleplay/${sessionId}`;
}
