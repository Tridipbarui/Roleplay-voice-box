"use client";

import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import InsightsOutlinedIcon from "@mui/icons-material/InsightsOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import {
  PageHeader,
  StatCard,
  EmptyState,
  ErrorState,
  PageLoader,
  type StatCardProps,
  type StatTrend,
} from "@/components/common";
import { SessionsTable, type SessionRow } from "@/components/sessions";
import { useSessionRows } from "@/hooks";
import { formatDate, getErrorMessage } from "@/utils";

const RECENT_SESSIONS_LIMIT = 5;
const TREND_WINDOW = 5;

type ScoredRow = SessionRow & { score: number };

function isScored(row: SessionRow): row is ScoredRow {
  return row.score !== null;
}

function computeImprovementTrend(
  scoredByDateAsc: ScoredRow[],
): { value: number; direction: StatTrend; windowSize: number } | null {
  const windowSize = Math.min(TREND_WINDOW, Math.floor(scoredByDateAsc.length / 2));
  if (windowSize === 0) return null;

  const recent = scoredByDateAsc.slice(-windowSize);
  const previous = scoredByDateAsc.slice(-2 * windowSize, -windowSize);
  const average = (rows: ScoredRow[]) =>
    rows.reduce((sum, row) => sum + row.score, 0) / rows.length;
  const diff = Math.round(average(recent) - average(previous));

  return { value: diff, direction: diff > 0 ? "up" : diff < 0 ? "down" : "neutral", windowSize };
}

export default function DashboardPage() {
  const { data: rows, error, isLoading, mutate } = useSessionRows();

  if (isLoading) {
    return (
      <>
        <PageHeader title="Dashboard" subtitle="Your sales roleplay activity at a glance." />
        <PageLoader label="Loading your activity…" />
      </>
    );
  }

  if (error) {
    return (
      <>
        <PageHeader title="Dashboard" subtitle="Your sales roleplay activity at a glance." />
        <ErrorState
          description={getErrorMessage(error, "Couldn't load your dashboard.")}
          action={
            <Button onClick={() => mutate()} variant="contained">
              Retry
            </Button>
          }
        />
      </>
    );
  }

  if (!rows || rows.length === 0) {
    return (
      <>
        <PageHeader title="Dashboard" subtitle="Your sales roleplay activity at a glance." />
        <EmptyState
          icon={<FactCheckOutlinedIcon sx={{ fontSize: 40 }} color="disabled" />}
          title="No activity yet"
          description="Start a roleplay call to see your stats and recent sessions here."
          action={
            <Button href="/roleplay" variant="contained" sx={{ mt: 2 }}>
              Start Roleplay
            </Button>
          }
        />
      </>
    );
  }

  const scoredByDateAsc = rows
    .filter(isScored)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const averageScore = scoredByDateAsc.length
    ? Math.round(scoredByDateAsc.reduce((sum, row) => sum + row.score, 0) / scoredByDateAsc.length)
    : null;

  const sortedByDateDesc = [...rows].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  const lastSession = sortedByDateDesc[0];

  const trend = computeImprovementTrend(scoredByDateAsc);

  const statCards: StatCardProps[] = [
    {
      label: "Total Practice Sessions",
      value: String(rows.length),
      icon: <FactCheckOutlinedIcon />,
    },
    {
      label: "Average Score",
      value: averageScore !== null ? `${averageScore}%` : "—",
      caption: averageScore === null ? "No scored sessions yet" : undefined,
      icon: <InsightsOutlinedIcon />,
    },
    {
      label: "Last Session",
      value: formatDate(lastSession.date),
      caption: lastSession.decisionMakerRole,
      icon: <EventAvailableOutlinedIcon />,
    },
    {
      label: "Improvement Trend",
      value: trend ? `${trend.value > 0 ? "+" : ""}${trend.value}%` : "—",
      caption: trend
        ? `vs previous ${trend.windowSize} sessions`
        : "Not enough scored sessions yet",
      icon: <TrendingUpOutlinedIcon />,
      trend: trend?.direction,
    },
  ];

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Your sales roleplay activity at a glance." />
      <Grid container spacing={2}>
        {statCards.map((card) => (
          <Grid key={card.label} size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard {...card} />
          </Grid>
        ))}
      </Grid>
      <Stack spacing={1.5} sx={{ mt: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Recent Sessions
        </Typography>
        <SessionsTable rows={sortedByDateDesc.slice(0, RECENT_SESSIONS_LIMIT)} />
      </Stack>
    </>
  );
}
