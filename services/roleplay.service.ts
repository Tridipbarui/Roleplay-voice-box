import type { RoleplaySession } from "@/types";
import { apiClient, API_ENDPOINTS } from "./api";

export interface RoleplayService {
  getSessions(): Promise<RoleplaySession[]>;
  getSession(sessionId: string): Promise<RoleplaySession>;
  startSession(personaId: string): Promise<RoleplaySession>;
  endSession(sessionId: string): Promise<RoleplaySession>;
}

class RoleplayApiService implements RoleplayService {
  async getSessions(): Promise<RoleplaySession[]> {
    const response = await apiClient.get<RoleplaySession[]>(API_ENDPOINTS.roleplay.sessions);
    return response.data;
  }

  async getSession(sessionId: string): Promise<RoleplaySession> {
    const response = await apiClient.get<RoleplaySession>(
      API_ENDPOINTS.roleplay.session(sessionId),
    );
    return response.data;
  }

  async startSession(personaId: string): Promise<RoleplaySession> {
    const response = await apiClient.post<RoleplaySession>(API_ENDPOINTS.roleplay.sessions, {
      personaId,
    });
    return response.data;
  }

  async endSession(sessionId: string): Promise<RoleplaySession> {
    const response = await apiClient.post<RoleplaySession>(API_ENDPOINTS.roleplay.end(sessionId));
    return response.data;
  }
}

export const roleplayService: RoleplayService = new RoleplayApiService();
