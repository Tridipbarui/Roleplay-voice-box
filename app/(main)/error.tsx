"use client";

import { useEffect } from "react";
import Button from "@mui/material/Button";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import { ErrorState } from "@/components/common";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorState
      title="This page couldn't load"
      description="Something went wrong while rendering this page. You can try again."
      action={
        <Button variant="contained" startIcon={<RefreshOutlinedIcon />} onClick={() => reset()}>
          Try again
        </Button>
      }
    />
  );
}
