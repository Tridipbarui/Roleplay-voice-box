import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { PageHeader, SurfaceCard } from "@/components/common";

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your profile and preferences." />
      <SurfaceCard sx={{ maxWidth: 480 }}>
        <Stack spacing={2}>
          <TextField label="Name" disabled fullWidth />
          <TextField label="Email" disabled fullWidth />
        </Stack>
      </SurfaceCard>
    </>
  );
}
