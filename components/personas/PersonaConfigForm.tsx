"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm, type Control, type Path } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Alert from "@mui/material/Alert";
import Autocomplete from "@mui/material/Autocomplete";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import Grid from "@mui/material/Grid";
import InputLabel from "@mui/material/InputLabel";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { getErrorMessage } from "@/utils";
import { SurfaceCard } from "@/components/common";
import {
  BUDGETS,
  COMPANY_SIZES,
  COMPETITOR_SUGGESTIONS,
  CUSTOMER_PERSONALITIES,
  DECISION_MAKER_ROLES,
  DIFFICULTIES,
  DIFFICULTY_LABELS,
  INDUSTRIES,
  OBJECTIONS,
  PAIN_POINTS,
  personaConfigSchema,
  type PersonaConfigFormValues,
} from "./schema";

interface ControlledSelectFieldProps {
  control: Control<PersonaConfigFormValues>;
  name: Extract<
    Path<PersonaConfigFormValues>,
    | "industry"
    | "customerPersonality"
    | "difficulty"
    | "companySize"
    | "decisionMakerRole"
    | "budget"
  >;
  label: string;
  options: readonly string[];
  getLabel?: (value: string) => string;
}

function ControlledSelectField({
  control,
  name,
  label,
  options,
  getLabel,
}: ControlledSelectFieldProps) {
  const labelId = `${name}-label`;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormControl fullWidth error={!!fieldState.error}>
          <InputLabel id={labelId}>{label}</InputLabel>
          <Select labelId={labelId} label={label} {...field}>
            {options.map((option) => (
              <MenuItem key={option} value={option}>
                {getLabel ? getLabel(option) : option}
              </MenuItem>
            ))}
          </Select>
          {fieldState.error && <FormHelperText>{fieldState.error.message}</FormHelperText>}
        </FormControl>
      )}
    />
  );
}

interface PersonaConfigFormProps {
  defaultValues: PersonaConfigFormValues;
  onSubmit: (values: PersonaConfigFormValues) => Promise<void>;
  submitLabel?: string;
  submittingLabel?: string;
}

export default function PersonaConfigForm({
  defaultValues,
  onSubmit,
  submitLabel = "Save Persona",
  submittingLabel = "Saving…",
}: PersonaConfigFormProps) {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<PersonaConfigFormValues>({
    resolver: zodResolver(personaConfigSchema),
    defaultValues,
  });

  const handleFormSubmit = async (values: PersonaConfigFormValues) => {
    setSubmitError(null);
    try {
      await onSubmit(values);
    } catch (error) {
      setSubmitError(getErrorMessage(error, "Couldn't save this persona. Please try again."));
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit(handleFormSubmit)} noValidate>
      <SurfaceCard sx={{ p: { xs: 2, sm: 3 } }}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <ControlledSelectField
              control={control}
              name="industry"
              label="Industry"
              options={INDUSTRIES}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <ControlledSelectField
              control={control}
              name="customerPersonality"
              label="Customer Personality"
              options={CUSTOMER_PERSONALITIES}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <ControlledSelectField
              control={control}
              name="difficulty"
              label="Difficulty"
              options={DIFFICULTIES}
              getLabel={(value) => DIFFICULTY_LABELS[value]}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <ControlledSelectField
              control={control}
              name="companySize"
              label="Company Size"
              options={COMPANY_SIZES}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <ControlledSelectField
              control={control}
              name="decisionMakerRole"
              label="Decision Maker Role"
              options={DECISION_MAKER_ROLES}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <ControlledSelectField
              control={control}
              name="budget"
              label="Budget"
              options={BUDGETS}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Controller
              control={control}
              name="painPoints"
              render={({ field, fieldState }) => (
                <FormControl fullWidth error={!!fieldState.error}>
                  <InputLabel id="pain-points-label">Pain Points</InputLabel>
                  <Select
                    labelId="pain-points-label"
                    label="Pain Points"
                    multiple
                    {...field}
                    renderValue={(selected) => (
                      <Stack direction="row" spacing={0.5} sx={{ flexWrap: "wrap", gap: 0.5 }}>
                        {(selected as string[]).map((value) => (
                          <Chip key={value} label={value} size="small" />
                        ))}
                      </Stack>
                    )}
                  >
                    {PAIN_POINTS.map((option) => (
                      <MenuItem key={option} value={option}>
                        <Checkbox checked={field.value.includes(option)} size="small" />
                        <ListItemText primary={option} />
                      </MenuItem>
                    ))}
                  </Select>
                  {fieldState.error && <FormHelperText>{fieldState.error.message}</FormHelperText>}
                </FormControl>
              )}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Controller
              control={control}
              name="competitors"
              render={({ field, fieldState }) => (
                <Autocomplete
                  multiple
                  freeSolo
                  options={COMPETITOR_SUGGESTIONS}
                  value={field.value}
                  onChange={(_event, newValue) => field.onChange(newValue)}
                  renderValue={(value, getItemProps) =>
                    value.map((option, index) => {
                      const { key, ...itemProps } = getItemProps({ index });
                      return <Chip key={key} label={option} size="small" {...itemProps} />;
                    })
                  }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Competitors"
                      placeholder="Type a competitor and press enter"
                      error={!!fieldState.error}
                      helperText={
                        fieldState.error?.message ?? "Press enter to add a custom competitor"
                      }
                    />
                  )}
                />
              )}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Controller
              control={control}
              name="possibleObjections"
              render={({ field, fieldState }) => (
                <FormControl component="fieldset" error={!!fieldState.error} sx={{ width: "100%" }}>
                  <FormLabel component="legend">Possible Objections</FormLabel>
                  <FormGroup>
                    <Grid container>
                      {OBJECTIONS.map((option) => (
                        <Grid key={option} size={{ xs: 12, sm: 6 }}>
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={field.value.includes(option)}
                                onChange={(event) => {
                                  const next = event.target.checked
                                    ? [...field.value, option]
                                    : field.value.filter((value) => value !== option);
                                  field.onChange(next);
                                }}
                              />
                            }
                            label={option}
                          />
                        </Grid>
                      ))}
                    </Grid>
                  </FormGroup>
                  {fieldState.error && <FormHelperText>{fieldState.error.message}</FormHelperText>}
                </FormControl>
              )}
            />
          </Grid>
        </Grid>

        {submitError && (
          <Alert severity="error" sx={{ mt: 3 }}>
            {submitError}
          </Alert>
        )}

        <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            startIcon={isSubmitting ? <CircularProgress size={16} color="inherit" /> : undefined}
          >
            {isSubmitting ? submittingLabel : submitLabel}
          </Button>
          <Button
            type="button"
            variant="outlined"
            disabled={isSubmitting}
            onClick={() => router.back()}
          >
            Cancel
          </Button>
        </Stack>
      </SurfaceCard>
    </Box>
  );
}
