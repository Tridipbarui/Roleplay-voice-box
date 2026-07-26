import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import type { SessionStatus } from "@/types";
import { formatDate, formatDuration } from "@/utils";

export interface SessionRow {
  id: string;
  industry: string;
  decisionMakerRole: string;
  date: string;
  durationSeconds: number;
  status: SessionStatus;
  score: number | null;
}

interface SessionsTableProps {
  rows: SessionRow[];
}

const STATUS_META: Record<SessionStatus, { label: string; color: "success" | "info" | "default" }> =
  {
    completed: { label: "Completed", color: "success" },
    "in-progress": { label: "In Progress", color: "info" },
    idle: { label: "Idle", color: "default" },
  };

export default function SessionsTable({ rows }: SessionsTableProps) {
  return (
    <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 3 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Industry</TableCell>
            <TableCell>Persona</TableCell>
            <TableCell>Date</TableCell>
            <TableCell>Duration</TableCell>
            <TableCell>Status</TableCell>
            <TableCell align="right">Score</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id} hover>
              <TableCell>{row.industry}</TableCell>
              <TableCell>{row.decisionMakerRole}</TableCell>
              <TableCell>{formatDate(row.date)}</TableCell>
              <TableCell>{formatDuration(row.durationSeconds)}</TableCell>
              <TableCell>
                <Chip
                  label={STATUS_META[row.status].label}
                  color={STATUS_META[row.status].color}
                  size="small"
                  variant="outlined"
                />
              </TableCell>
              <TableCell align="right">{row.score !== null ? `${row.score}%` : "—"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
