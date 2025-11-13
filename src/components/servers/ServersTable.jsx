import {
  Box,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
  Typography,
  Button,
  Chip,
  alpha,
} from "@mui/material";

/** Compact blue progress bar with value label */
function StatBar({ value, label }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 160 }}>
      <Typography
        variant="body2"
        sx={{ width: 48, textAlign: "right", fontWeight: 500, color: "text.secondary" }}
      >
        {label ?? `${value.toFixed(1)}%`}
      </Typography>
      <LinearProgress
        variant="determinate"
        value={Math.min(100, value)}
        sx={{
          flex: 1,
          height: 8,
          borderRadius: 999,
          bgcolor: (t) => alpha(t.palette.primary.main, 0.08),
          "& .MuiLinearProgress-bar": {
            bgcolor: "primary.main",
          },
        }}
      />
    </Box>
  );
}

export default function ServersTable({ rows = [] }) {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "grey.200",
        borderRadius: 3,
        boxShadow: 1,
        mt: 2,
      }}
    >
      <CardContent sx={{ p: 0 }}>
        <TableContainer>
          <Table sx={{ minWidth: 1360 }} size="small">
            {/* --- Header --- */}
            <TableHead>
              <TableRow
                sx={{
                  bgcolor: (t) => alpha(t.palette.primary.main, 0.06),
                  "& th": {
                    fontWeight: 600,
                    color: "text.primary",
                    borderBottom: "none",
                    py: 1.5,
                  },
                }}
              >
                <TableCell>Host Name</TableCell>
                <TableCell>CPU Used %</TableCell>
                <TableCell>Memory Used</TableCell>
                <TableCell>Disk Used %</TableCell>
                <TableCell>I/O Wait %</TableCell>
                <TableCell>Load 15 (Min)</TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>

            {/* --- Body --- */}
            <TableBody>
              {rows.map((r, i) => (
                <TableRow
                  key={r.id || i}
                  hover
                  sx={{
                    transition: "background 0.2s ease",
                    "&:hover": {
                      bgcolor: (t) => alpha(t.palette.primary.main, 0.04),
                    },
                    "& td": {
                      borderBottom: "1px solid",
                      borderColor: "grey.100",
                      py: 1.25,
                    },
                  }}
                >
                  <TableCell>
                    <Typography variant="body1" fontWeight={600} color="primary.main">
                      {r.id}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <StatBar value={r.cpu} />
                  </TableCell>

                  <TableCell>
                    <StatBar value={r.memPct} label={`${r.memGB} GB`} />
                  </TableCell>

                  <TableCell>
                    <StatBar value={r.diskPct} />
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      variant="outlined"
                      color="info"
                      label={`${r.ioWait}%`}
                      sx={{
                        fontWeight: 500,
                        borderRadius: 2,
                        bgcolor: (t) => alpha(t.palette.info.main, 0.08),
                      }}
                    />
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      variant="outlined"
                      color={r.load15 > 10 ? "error" : r.load15 > 3 ? "warning" : "success"}
                      label={r.load15}
                      sx={{
                        fontWeight: 500,
                        borderRadius: 2,
                        bgcolor: (t) => alpha(t.palette.primary.main, 0.05),
                      }}
                    />
                  </TableCell>

                  <TableCell align="right">
                    <Button
                      variant="contained"
                      size="small"
                      sx={{
                        textTransform: "none",
                        fontWeight: 500,
                        borderRadius: 2,
                        bgcolor: "primary.main",
                        "&:hover": { bgcolor: "primary.dark" },
                      }}
                    >
                      View Host Info
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}
