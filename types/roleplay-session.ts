export type SessionStatus = "idle" | "in-progress" | "completed";

export type MessageSpeaker = "rep" | "ai-buyer";

export interface TranscriptMessage {
  id: string;
  speaker: MessageSpeaker;
  text: string;
  timestampMs: number;
}

export interface RoleplaySession {
  id: string;
  personaId: string;
  status: SessionStatus;
  startedAt: string | null;
  endedAt: string | null;
}
