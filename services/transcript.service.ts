import type { TranscriptMessage } from "@/types";
import { apiClient, API_ENDPOINTS } from "./api";

export type AppendTranscriptMessageInput = Omit<TranscriptMessage, "id">;

export interface TranscriptService {
  getMessages(sessionId: string): Promise<TranscriptMessage[]>;
  appendMessage(sessionId: string, input: AppendTranscriptMessageInput): Promise<TranscriptMessage>;
}

class TranscriptApiService implements TranscriptService {
  async getMessages(sessionId: string): Promise<TranscriptMessage[]> {
    const response = await apiClient.get<TranscriptMessage[]>(
      API_ENDPOINTS.transcript.bySession(sessionId),
    );
    return response.data;
  }

  async appendMessage(
    sessionId: string,
    input: AppendTranscriptMessageInput,
  ): Promise<TranscriptMessage> {
    const response = await apiClient.post<TranscriptMessage>(
      API_ENDPOINTS.transcript.bySession(sessionId),
      input,
    );
    return response.data;
  }
}

export const transcriptService: TranscriptService = new TranscriptApiService();
