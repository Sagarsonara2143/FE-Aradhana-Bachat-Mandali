import { apiClient, withFallback } from "@/services/apiClient";
import { MOCK_GALLERY } from "@/lib/mock/gallery";
import type { GalleryImage } from "@/types";

export async function getGalleryImages(): Promise<GalleryImage[]> {
  return withFallback(
    async () => (await apiClient.get<GalleryImage[]>("/gallery")).data,
    () => MOCK_GALLERY,
  );
}
