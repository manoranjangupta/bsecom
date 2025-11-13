// src/components/servers/UtilizationSection.jsx
import { Box, Card, CardContent, Grid, Stack, Typography } from "@mui/material";
import DotGrid from "../common/DotGrid";

function StackedBar({ good=0, warn=0, bad=0 }) {
  const total = good + warn + bad || 1;
  const g = (good / total) * 100,
    w = (warn / total) * 100,
    b = (bad / total) * 100;

  return (
    <Stack direction="row" alignItems="center" spacing={1}>
      <Typography variant="caption" color="text.secondary">0%</Typography>
      <Box sx={{ flex: 1, height: 8, borderRadius: 999, overflow: "hidden", display: "flex", bgcolor: "grey.200" }}>
        <Box sx={{ width: `${g}%`, bgcolor: "success.main" }} />
        <Box sx={{ width: `${w}%`, bgcolor: "warning.main" }} />
        <Box sx={{ width: `${b}%`, bgcolor: "error.main" }} />
      </Box>
      <Typography variant="caption" color="text.secondary">100%</Typography>
    </Stack>
  );
}

function bucketize(values, warn=90, good=70) {
  let goodC=0, warnC=0, badC=0;
  values.forEach(v => { if (v >= warn) badC++; else if (v >= good) warnC++; else goodC++; });
  return { goodC, warnC, badC };
}

function UtilCard({ title, values }) {
  const { goodC, warnC, badC } = bucketize(values);
  return (
    <Card elevation={0} sx={{ border: "1px solid", borderColor: "grey.200", borderRadius: 3 }}>
      <CardContent sx={{ p: 2 }}>
        <Typography fontWeight={700} sx={{ mb: 1 }}>{title}</Typography>
        <StackedBar good={goodC} warn={warnC} bad={badC} />
        <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1 }}>
          {values.length} Servers
        </Typography>
        <Box sx={{ mt: 1 }}>
          <DotGrid values={values} />
        </Box>
      </CardContent>
    </Card>
  );
}

export default function UtilizationSection({ data }) {
  if (!data) return null;
  const { cpu, memory, disk } = data;
  return (
    <Grid container spacing={2} sx={{ mt: 0.5 }}>
      <Grid item xs={12} md={6}><UtilCard title="CPU Utilization" values={cpu} /></Grid>
      <Grid item xs={12} md={6}><UtilCard title="Memory Utilization" values={memory} /></Grid>
      <Grid item xs={12}><UtilCard title="Disk Utilization" values={disk} /></Grid>
    </Grid>
  );
}
