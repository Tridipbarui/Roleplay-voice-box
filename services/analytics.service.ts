import type { SessionScore } from "@/types";
import { apiClient, API_ENDPOINTS } from "./api";

export interface AnalyticsService {
  getSessionScore(sessionId: string): Promise<SessionScore>;
  getScoreHistory(): Promise<SessionScore[]>;
}

class AnalyticsApiService implements AnalyticsService {
  async getSessionScore(sessionId: string): Promise<SessionScore> {
    const response = await apiClient.get<SessionScore>(
      API_ENDPOINTS.analytics.bySession(sessionId),
    );
    return response.data;
  }

  async getScoreHistory(): Promise<SessionScore[]> {
    const response = await apiClient.get<SessionScore[]>(API_ENDPOINTS.analytics.history);
    return response.data;
  }
}

export const analyticsService: AnalyticsService = new AnalyticsApiService();
