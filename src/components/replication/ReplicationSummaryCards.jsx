import { Grid } from "@mui/material";
import KPIRefCard from "../common/KPIRefCard";

export default function ReplicationSummaryCards({ overview }) {
  if (!overview) return null;
  const { totalPairs, activePairs, laggingPairs, health } = overview;

  const activePct   = Math.round((activePairs / Math.max(1, totalPairs)) * 100);
  const laggingPct  = Math.round((laggingPairs / Math.max(1, totalPairs)) * 100);
  const healthPct   = Math.round((health.good / Math.max(1, health.totalChecks)) * 100);

  return (
    <Grid container spacing={2} >
      <Grid item xs={12} sm={6} md={3}  width={341} >
        <KPIRefCard
          title="Replication Pairs"
          value={totalPairs}
          inlineRight=""             // like reference: number + small text if needed
          topRight=""
          barPercent={60}            // short blue line (decorative like 'Servers')
          barColor="info.main"
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}  width={341}>
        <KPIRefCard
          title="Active Pairs"
          value={activePairs}
          inlineRight=""
          topRight={`${activePct}%`}
          barPercent={activePct}
          barColor="success.main"
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}  width={341}>
        <KPIRefCard
          title="Lagging Pairs"
          value={laggingPairs}
          inlineRight=""
          topRight={`${laggingPct}%`}
          barPercent={laggingPct}
          barColor="warning.main"
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}  width={341}>
        <KPIRefCard
          title="Health Checks"
          value={health.good}
          inlineRight="Good"
          inlineRightColor="success.main"
          topRight={`of ${health.totalChecks} Checks`}
          barPercent={healthPct >= 95 ? 100 : healthPct}
          barColor="success.main"
        />
      </Grid>
    </Grid>
  );
}
