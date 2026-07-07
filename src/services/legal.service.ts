import { apiClient, withFallback } from "@/services/apiClient";
import { MOCK_LEGAL_DOCS } from "@/lib/mock/legal";
import type { LegalDocument } from "@/types";

export async function getLegalDocuments(): Promise<LegalDocument[]> {
  return withFallback(
    async () => (await apiClient.get<LegalDocument[]>("/legal-documents")).data,
    () => MOCK_LEGAL_DOCS,
  );
}
