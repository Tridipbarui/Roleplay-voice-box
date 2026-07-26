import axios from "axios";

/** Extracts a user-facing message from an API error, falling back to a
 * generic message for anything that isn't a recognizable Axios/Error
 * shape. The backend's error responses always carry {"detail": "..."}
 * (see app.core.exceptions on the backend, and FastAPI's own validation
 * error shape), so that's checked first.
 */
export function getErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  if (axios.isAxiosError(error)) {
    const detail = (error.response?.data as { detail?: unknown } | undefined)?.detail;
    if (typeof detail === "string") return detail;
    if (error.message) return error.message;
  }
  if (error instanceof Error) return error.message;
  return fallback;
}
