// src/components/common/DotGrid.jsx
import { Box, Tooltip } from "@mui/material";

export default function DotGrid({
  values = [],
  thresholds = { good: 70, warn: 90 },
  size = 12,
  cols = 25,
}) {
  const { good, warn } = thresholds;
  const colorFor = (v) => (v >= warn ? "error.main" : v >= good ? "warning.main" : "success.main");

  return (
    <Box sx={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap: 0.6 }}>
      {values.map((v, i) => (
        <Tooltip key={i} title={`${v}%`}>
          <Box
            sx={{
              width: size,
              height: size,
              borderRadius: 999,
              bgcolor: colorFor(v),
              boxShadow: (t) => `0 0 0 1px ${t.palette.common.white} inset, 0 0 0 1px ${t.palette.grey[200]}`,
            }}
          />
        </Tooltip>
      ))}
    </Box>
  );
}
