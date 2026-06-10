// ============================================================
// Base HTTP client for communicating with the Rust/Axum backend
// ============================================================

const API_BASE_URL: string =
  (import.meta as any).env?.VITE_API_BASE_URL ?? "http://localhost:8080";

const REQUEST_TIMEOUT_MS = 10_000;

// ---- Custom error class ----

export class ApiError extends Error {
  /** HTTP status code (0 when the network request itself failed) */
  public readonly status: number;
  /** The `error` field returned by the backend JSON body, if any */
  public readonly serverMessage: string | null;

  constructor(message: string, status: number, serverMessage: string | null = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.serverMessage = serverMessage;
  }
}

// ---- Internal helpers ----

async function request<T>(
  method: "GET" | "POST",
  path: string,
  body?: unknown
): Promise<T> {
  const url = `${API_BASE_URL}${path}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const headers: Record<string, string> = {};
    if (body !== undefined) {
      headers["Content-Type"] = "application/json";
    }

    const response = await fetch(url, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    if (!response.ok) {
      let serverMessage: string | null = null;
      try {
        const errorBody = await response.json();
        if (errorBody && typeof errorBody.error === "string") {
          serverMessage = errorBody.error;
        }
      } catch {
        // Body wasn't JSON — that's fine, we'll use the status text.
      }

      throw new ApiError(
        serverMessage ?? `Request failed with status ${response.status}`,
        response.status,
        serverMessage
      );
    }

    const data: T = await response.json();
    return data;
  } catch (error: unknown) {
    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiError(
        "Request timed out — backend did not respond within 10 seconds",
        0,
        null
      );
    }

    // Network-level failure (DNS, refused, CORS, offline, etc.)
    throw new ApiError(
      "Backend unreachable — please check that the server is running",
      0,
      null
    );
  } finally {
    clearTimeout(timeout);
  }
}

// ---- Public API ----

export function apiGet<T>(path: string): Promise<T> {
  return request<T>("GET", path);
}

export function apiPost<T>(path: string, body: unknown): Promise<T> {
  return request<T>("POST", path, body);
}
