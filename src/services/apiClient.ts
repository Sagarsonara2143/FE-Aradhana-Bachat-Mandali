import axios, { type AxiosError } from "axios";

// Base URL comes from the environment. When it is not set (e.g. local dev before
// the backend exists), services fall back to isolated mock data via `withFallback`.
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";
export const isApiEnabled = Boolean(API_BASE_URL);

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

export class ApiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

/** Convert any thrown value into a consistent ApiError for the UI. */
export function normalizeError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message?: string }>;
    const message =
      axiosError.response?.data?.message ?? axiosError.message ?? "Something went wrong";
    return new ApiError(message, axiosError.response?.status);
  }
  if (error instanceof Error) return new ApiError(error.message);
  return new ApiError("An unexpected error occurred");
}

/**
 * Run an API call when the backend is configured; otherwise resolve with mock
 * data. If a configured API call fails, degrade gracefully to mock so the UI
 * keeps rendering (loading/empty states are handled by the components).
 */
export async function withFallback<T>(
  apiCall: () => Promise<T>,
  mock: () => T | Promise<T>,
): Promise<T> {
  if (!isApiEnabled) return mock();
  try {
    return await apiCall();
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[api] request failed, using mock data:", normalizeError(error).message);
    }
    return mock();
  }
}
