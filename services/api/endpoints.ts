export const API_ENDPOINTS = {
  personas: {
    list: "/personas",
    byId: (personaId: string) => `/personas/${personaId}`,
  },
  roleplay: {
    sessions: "/roleplay/sessions",
    session: (sessionId: string) => `/roleplay/sessions/${sessionId}`,
    end: (sessionId: string) => `/roleplay/sessions/${sessionId}/end`,
  },
  transcript: {
    bySession: (sessionId: string) => `/roleplay/sessions/${sessionId}/transcript`,
  },
  analytics: {
    bySession: (sessionId: string) => `/analytics/sessions/${sessionId}`,
    history: "/analytics/history",
  },
} as const;
