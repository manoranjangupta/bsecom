import { Box, Card, CardContent, Grid, Stack, Typography } from "@mui/material";
import DotGrid from "../common/DotGrid";

function bucketizeLag(values, warn=60, bad=85) {
  let good=0, warnC=0, badC=0;
  values.forEach(v => { if (v >= bad) badC++; else if (v >= warn) warnC++; else good++; });
  return { good, warnC, badC };
}

function StackedBar({ good=0, warn=0, bad=0 }) {
  const total = good + warn + bad || 1;
  const g=(good/total)*100, w=(warn/total)*100, b=(bad/total)*100;
  return (
    <Stack direction="row" alignItems="center" spacing={1}>
      <Typography variant="caption" color="text.secondary">10%</Typography>
      <Box sx={{ flex: 1, height: 8, borderRadius: 999, overflow: "hidden", display: "flex", bgcolor: "grey.200" }}>
        <Box sx={{ width: `${g}%`, bgcolor: "success.main" }} />
        <Box sx={{ width: `${w}%`, bgcolor: "warning.main" }} />
        <Box sx={{ width: `${b}%`, bgcolor: "error.main" }} />
      </Box>
      <Typography variant="caption" color="text.secondary">100%</Typography>
    </Stack>
  );
}

export default function ReplicationMetrics({ metrics }) {
  if (!metrics) return null;
  const { lagPct, throughput } = metrics;
  const buckets = bucketizeLag(lagPct);

  return (
    <Grid container spacing={2} sx={{ mt: 1 }}>
      <Grid item xs={12} md={6}  width={700}>
        <Card elevation={0} sx={{ border: "1px solid", borderColor: "grey.200", borderRadius: 3 }}>
          <CardContent sx={{ p: 2 }}>
            <Typography fontWeight={700} sx={{ mb: 1 }}>Replication Lag</Typography>
            <StackedBar good={buckets.good} warn={buckets.warnC} bad={buckets.badC}/>
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1 }}>
              {lagPct.length} Pairs
            </Typography>
            <Box sx={{ mt: 1 }}>
              {/* DotGrid uses thresholds; map lag % so higher = worse */}
              <DotGrid values={lagPct} thresholds={{ good: 60, warn: 85 }} />
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={6} width={700}>
        <Card elevation={0} sx={{ border: "1px solid", borderColor: "grey.200", borderRadius: 3 }}>
          <CardContent sx={{ p: 2 }}>
            <Typography fontWeight={700} sx={{ mb: 1 }}>Throughput (MB/s)</Typography>
           
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1 }}>
              {throughput.length} Pairs
            </Typography>
            <DotGrid
              values={throughput.map(v => Math.min(100, Math.round((v/300)*100)))}
              thresholds={{ good: 50, warn: 80 }}
            />
             <DotGrid
              values={throughput.map(v => Math.min(100, Math.round((v/300)*100)))}
              thresholds={{ good: 50, warn: 80 }}
            />
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
