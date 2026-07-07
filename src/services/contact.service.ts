import { apiClient, isApiEnabled, normalizeError } from "@/services/apiClient";

export type EnquiryPayload = {
  fullName: string;
  mobile: string;
  email?: string;
  subject: string;
  message: string;
};

export type EnquiryResult = { success: true } | { success: false; message: string };

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResult> {
  // No backend yet: simulate a successful submission so the UI flow is testable.
  if (!isApiEnabled) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { success: true };
  }

  try {
    await apiClient.post("/contact/enquiry", payload);
    return { success: true };
  } catch (error) {
    return { success: false, message: normalizeError(error).message };
  }
}
