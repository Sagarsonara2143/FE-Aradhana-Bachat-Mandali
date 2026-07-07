import { apiClient, withFallback } from "@/services/apiClient";
import { MOCK_VIDEOS } from "@/lib/mock/videos";
import type { VideoItem } from "@/types";

export async function getVideos(): Promise<VideoItem[]> {
  return withFallback(
    async () => (await apiClient.get<VideoItem[]>("/videos")).data,
    () => MOCK_VIDEOS,
  );
}
