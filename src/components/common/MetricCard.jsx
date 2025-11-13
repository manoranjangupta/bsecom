import { Card, CardContent, Stack, Typography, LinearProgress } from '@mui/material';

export default function MetricCard({ title, value, subtitle, progress, color='primary' }) {
  return (
    <Card elevation={0} sx={{ borderRadius: 2, border: '1px solid', borderColor: 'grey.200' }}>
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>{title}</Typography>
        <Stack direction="row" alignItems="baseline" spacing={1}>
          <Typography variant="h4" fontWeight={700}>{value}</Typography>
          {subtitle && <Typography variant="body2" color="text.secondary">{subtitle}</Typography>}
        </Stack>
        {typeof progress === 'number' && (
          <LinearProgress
            variant="determinate"
            value={progress}
            color={color}
            sx={{ mt: 2, height: 6, borderRadius: 999 }}
          />
        )}
      </CardContent>
    </Card>
  );
}
