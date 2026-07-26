import type { MessageSpeaker } from "./roleplay-session";

/**
 * Wire contract for the backend's roleplay WebSocket (app.schemas.websocket
 * on the backend). Unlike the REST schemas, these messages are NOT
 * camelCased — the backend sends them as plain Pydantic field names.
 */

export type ConversationStage =
  "opening" | "discovery" | "pitch" | "objection_handling" | "closing" | "ended";

export interface ConversationState {
  status: "idle" | "in-progress" | "completed";
  turn_count: number;
  elapsed_seconds: number;
  stage: ConversationStage;
  interest_level: number;
  objections_raised: string[];
  resolved_objections: string[];
  customer_sentiment: "positive" | "neutral" | "negative";
  products_discussed: string[];
  buying_signals: string[];
  next_expected_action: string;
}

export type RoleplaySocketMessage =
  | { type: "connection_status"; status: "connected" | "reconnecting" | "disconnected" }
  | { type: "heartbeat" }
  | { type: "transcript_message"; speaker: MessageSpeaker; text: string; timestamp_ms: number }
  | { type: "message_delta"; speaker: MessageSpeaker; text_so_far: string }
  | { type: "session_update"; state: ConversationState }
  | { type: "error"; message: string };

/** Client -> server. heartbeat_ack is sent automatically by
 * use-roleplay-socket itself; rep_utterance is sent by callers (see
 * CallScreen) once the browser's SpeechRecognition finalizes an
 * utterance — the backend never receives raw audio. */
export type RoleplaySocketOutboundMessage =
  { type: "heartbeat_ack" } | { type: "rep_utterance"; text: string };
