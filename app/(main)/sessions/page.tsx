"use client";

import Button from "@mui/material/Button";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import { PageHeader, EmptyState, ErrorState, PageLoader } from "@/components/common";
import { SessionsTable } from "@/components/sessions";
import { useSessionRows } from "@/hooks";
import { getErrorMessage } from "@/utils";

export default function PastSessionsPage() {
  const { data: rows, error, isLoading, mutate } = useSessionRows();

  return (
    <>
      <PageHeader title="Past Sessions" subtitle="Review your past roleplay sessions." />
      {isLoading ? (
        <PageLoader label="Loading sessions…" />
      ) : error ? (
        <ErrorState
          description={getErrorMessage(error, "Couldn't load sessions.")}
          action={
            <Button onClick={() => mutate()} variant="contained">
              Retry
            </Button>
          }
        />
      ) : !rows || rows.length === 0 ? (
        <EmptyState
          icon={<HistoryOutlinedIcon sx={{ fontSize: 40 }} color="disabled" />}
          title="No sessions yet"
          description="Completed sessions and their transcripts will show up here."
        />
      ) : (
        <SessionsTable rows={rows} />
      )}
    </>
  );
}
