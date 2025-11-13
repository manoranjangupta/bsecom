import { Card, CardContent, Stack, Typography, Box } from "@mui/material";
import { alpha } from "@mui/material/styles";

/**
 * Reference-accurate KPI card:
 * - title (left) + topRight text (right)
 * - big value + small inlineRight text beside the number
 * - thin accent bar with % width
 */
export default function KPIRefCard({
  title,
  value,
  inlineRight,            // small text beside value (e.g., "0 idle", "Good")
  inlineRightColor = "text.secondary",
  topRight,               // small text on far top-right (e.g., "2%", "70%", "of 67 Checks")
  topRightColor = "text.secondary",
  barPercent = 100,       // 0..100
  barColor = "primary.main",
}) {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 1,
        border: "1px solid",
        borderColor: "grey.200",
        bgcolor: (t) => alpha(t.palette.common.white, 0.98),
        boxShadow: 1,
      }}
    >
      <CardContent sx={{ p: 2 }}>
        {/* Header row: title + top-right text */}
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
          <Typography variant="subtitle2" color="text.secondary">
            {title}
          </Typography>
          {topRight && (
            <Typography variant="body2" color={topRightColor}>
              {topRight}
            </Typography>
          )}
        </Stack>

        {/* Value + inline-right */}
        <Stack direction="row" alignItems="baseline" justifyContent="space-between" sx={{ mb: 1 }}>
          <Typography variant="h4" fontWeight={800} lineHeight={1}>
            {value}
          </Typography>

          {inlineRight && (
            <Typography variant="body2" color={inlineRightColor}>
              {inlineRight}
            </Typography>
          )}
        </Stack>

        {/* Thin accent bar */}
        <Box
          sx={{
            height: 6,
            borderRadius: 999,
            overflow: "hidden",
            bgcolor: "grey.200",
          }}
        >
          <Box
            sx={{
              height: "100%",
              width: `${Math.max(0, Math.min(100, barPercent))}%`,
              bgcolor: barColor,
            }}
          />
        </Box>
      </CardContent>
    </Card>
  );
}
