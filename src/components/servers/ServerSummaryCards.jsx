import { Grid } from "@mui/material";
import KPIRefCard from "../common/KPIRefCard";

export default function ServerSummaryCards({ overview }) {
  if (!overview) return null;
  const { totalServers, hotServers, underUtilized, health } = overview;

  const hotPct    = Math.round((hotServers / Math.max(1, totalServers)) * 100);        // e.g., 2
  const underPct  = Math.round((underUtilized / Math.max(1, totalServers)) * 100);     // e.g., 70
  const healthPct = Math.round((health.good  / Math.max(1, health.totalChecks)) * 100); // e.g., 100

  return (
    <Grid container spacing={4} sx={{ alignItems: "stretch" }}>
      {/* Servers */}
      <Grid item xs={12} sm={6} md={3} width={320}>
        <KPIRefCard
          title="Servers"
          value={totalServers}
          inlineRight="0 idle"
          topRight={""}                // nothing on the top-right in the reference
          barPercent={60}              // short cyan line as in the screenshot
          barColor="info.main"
        />
      </Grid>

      {/* Hot Servers */}
      <Grid item xs={12} sm={6} width={320} md={3}>
        <KPIRefCard
          title="Hot Servers"
          value={hotServers}
          inlineRight={""}
          topRight={`${hotPct}%`}      // small % on top-right
          barPercent={hotPct}
          barColor="error.main"        // pink/red accent
        />
      </Grid>

      {/* Underutilized Servers */}
      <Grid item xs={12} sm={6} md={3} width={320}>
        <KPIRefCard
          title="Underutilized Servers"
          value={underUtilized}
          inlineRight={""}
          topRight={`${underPct}%`}    // small % on top-right
          barPercent={underPct}
          barColor="warning.main"      // yellow accent
        />
      </Grid>

      {/* Health Checks */}
      <Grid item xs={12} sm={6} md={3} width={320}>
        <KPIRefCard
          title="Health Checks"
          value={health.good}
          inlineRight="Good"           // green "Good" beside number
          inlineRightColor="success.main"
          topRight={`of ${health.totalChecks} Checks`}  // small text on top-right
          barPercent={healthPct >= 95 ? 100 : healthPct}
          barColor="success.main"      // green accent
        />
      </Grid>
    </Grid>
  );
}
