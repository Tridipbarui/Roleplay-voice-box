export interface PerformanceMetric {
  label: string;
  value: number;
  maxValue: number;
}

export interface TimelinePoint {
  minute: number;
  repSeconds: number;
  customerSeconds: number;
}

export interface SessionScore {
  sessionId: string;
  overallScore: number;
  metrics: PerformanceMetric[];
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  timeline: TimelinePoint[];
  summary: string;
}
