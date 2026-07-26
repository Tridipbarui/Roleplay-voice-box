"use client";

import useSWR from "swr";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import InsightsOutlinedIcon from "@mui/icons-material/InsightsOutlined";
import { PageHeader, EmptyState, ErrorState, PageLoader } from "@/components/common";
import {
  ConversationTimelineChart,
  InsightList,
  OverallScoreGauge,
  RadarChartCard,
  ScoreBreakdownChart,
} from "@/components/analytics";
import { analyticsService } from "@/services";
import { getErrorMessage } from "@/utils";

async function loadMostRecentScore() {
  const history = await analyticsService.getScoreHistory();
  return history[0] ?? null;
}

export default function AnalyticsPage() {
  const {
    data: sessionScore,
    error,
    isLoading,
    mutate,
  } = useSWR("score-history", loadMostRecentScore);

  return (
    <>
      <PageHeader
        title="Session Analytics"
        subtitle="A breakdown of your most recent roleplay performance."
      />
      {isLoading ? (
        <PageLoader label="Loading analytics…" />
      ) : error ? (
        <ErrorState
          description={getErrorMessage(error, "Couldn't load analytics.")}
          action={
            <Button onClick={() => mutate()} variant="contained">
              Retry
            </Button>
          }
        />
      ) : !sessionScore ? (
        <EmptyState
          icon={<InsightsOutlinedIcon sx={{ fontSize: 40 }} color="disabled" />}
          title="No analytics yet"
          description="Complete a roleplay session to see your performance breakdown here."
        />
      ) : (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 5 }}>
            <OverallScoreGauge score={sessionScore.overallScore} summary={sessionScore.summary} />
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <RadarChartCard metrics={sessionScore.metrics} />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <InsightList title="Strengths" tone="positive" items={sessionScore.strengths} />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <InsightList title="Weaknesses" tone="negative" items={sessionScore.weaknesses} />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <InsightList
              title="Recommendations"
              tone="suggestion"
              items={sessionScore.recommendations}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <ScoreBreakdownChart metrics={sessionScore.metrics} />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <ConversationTimelineChart timeline={sessionScore.timeline} />
          </Grid>
        </Grid>
      )}
    </>
  );
}
