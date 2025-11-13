import {
  Card, CardContent, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Chip, Button, Typography, Box, alpha
} from "@mui/material";

function StatusChip({ status }) {
  const map = {
    Healthy:  { color: "success", bg: (t)=>alpha(t.palette.success.main, .08) },
    Warning:  { color: "warning", bg: (t)=>alpha(t.palette.warning.main, .10) },
    Critical: { color: "error",   bg: (t)=>alpha(t.palette.error.main, .10) },
  };
  const c = map[status] ?? { color: "default", bg: (t)=>alpha(t.palette.grey[500], .1) };
  return <Chip size="small" variant="outlined" color={c.color} label={status} sx={{ bgcolor: c.bg }} />;
}

export default function ReplicationTable({ rows=[] }) {
  return (
    <Card elevation={0} sx={{ border: "1px solid", borderColor: "grey.200", borderRadius: 3, boxShadow: 1, mt: 2 }}>
      <CardContent sx={{ p: 0 }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ bgcolor: (t)=>alpha(t.palette.primary.main, .06), "& th": { fontWeight: 600, borderBottom: "none", py: 1.5 } }}>
                <TableCell>Pair</TableCell>
                <TableCell>Mode</TableCell>
                <TableCell>Source</TableCell>
                <TableCell>Target</TableCell>
                <TableCell>Lag (ms)</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Throughput (MB/s)</TableCell>
                <TableCell>Last Snapshot</TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((r, i)=>(
                <TableRow key={r.id||i} hover sx={{
                  "& td": { borderBottom: "1px solid", borderColor: "grey.100", py: 1.25 },
                  "&:hover": { bgcolor: (t)=>alpha(t.palette.primary.main, .04) }
                }}>
                  <TableCell><Typography color="primary.main" fontWeight={600}>{r.id}</Typography></TableCell>
                  <TableCell>{r.mode}</TableCell>
                  <TableCell><Typography variant="body2" color="text.secondary">{r.source}</Typography></TableCell>
                  <TableCell><Typography variant="body2" color="text.secondary">{r.target}</Typography></TableCell>
                  <TableCell>{r.lagMs}</TableCell>
                  <TableCell><StatusChip status={r.status}/></TableCell>
                  <TableCell>{r.tputMBs}</TableCell>
                  <TableCell>{r.lastSnap}</TableCell>
                  <TableCell align="right">
                    <Button size="small" variant="contained" sx={{ textTransform: "none", borderRadius: 2 }}>
                      View Details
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
