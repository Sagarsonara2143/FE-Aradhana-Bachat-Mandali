import { apiClient, isApiEnabled, normalizeError } from "@/services/apiClient";

export type LoginPayload = {
  identifier: string;
  password: string;
  remember?: boolean;
};

export type LoginResult = { success: true } | { success: false; message: string };

export async function login(payload: LoginPayload): Promise<LoginResult> {
  // Placeholder until the auth backend is available. Returns an informative
  // message rather than performing any real authentication.
  if (!isApiEnabled) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return {
      success: false,
      message: "Member login is not active yet. Please contact our office for access.",
    };
  }

  try {
    await apiClient.post("/auth/login", payload);
    return { success: true };
  } catch (error) {
    return { success: false, message: normalizeError(error).message };
  }
}
