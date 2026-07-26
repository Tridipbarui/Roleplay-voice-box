"use client";

import useSWR, { type SWRResponse } from "swr";
import type { SessionRow } from "@/components/sessions";
import { analyticsService, personaService, roleplayService } from "@/services";

function toDurationSeconds(startedAt: string | null, endedAt: string | null): number {
  if (!startedAt || !endedAt) return 0;
  const seconds = (new Date(endedAt).getTime() - new Date(startedAt).getTime()) / 1000;
  return Math.max(0, Math.round(seconds));
}

async function loadSessionRows(): Promise<SessionRow[]> {
  const [sessions, personas, scores] = await Promise.all([
    roleplayService.getSessions(),
    personaService.getPersonas(),
    analyticsService.getScoreHistory(),
  ]);
  const personaById = new Map(personas.map((persona) => [persona.id, persona]));
  const scoreBySessionId = new Map(scores.map((score) => [score.sessionId, score.overallScore]));

  return sessions.map((session) => {
    const persona = personaById.get(session.personaId);
    return {
      id: session.id,
      industry: persona?.industry ?? "Unknown",
      decisionMakerRole: persona?.decisionMakerRole ?? "Unknown",
      date: session.startedAt ?? session.endedAt ?? new Date(0).toISOString(),
      durationSeconds: toDurationSeconds(session.startedAt, session.endedAt),
      status: session.status,
      score: scoreBySessionId.get(session.id) ?? null,
    };
  });
}

/** Joins RoleplaySession + Persona + SessionScore into the flattened
 * SessionRow view-model used by both the Dashboard and Past Sessions
 * pages — a single SWR cache key ("session-rows") means both pages share
 * one fetch/cache rather than re-requesting the same three endpoints.
 */
export function useSessionRows(): SWRResponse<SessionRow[]> {
  return useSWR("session-rows", loadSessionRows);
}
