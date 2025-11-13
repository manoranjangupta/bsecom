import { Box, Card, CardContent, Chip, Grid, Stack, Typography } from '@mui/material';
import DotGrid from '../common/DotGrid';

export default function HealthSection({ checks = 67, good = 67, critical = 0, unknown = 0 }) {
  // reuse DotGrid with synthetic percentages (good=0, warn=0 mapping)
  const values = Array.from({length: checks}, (_,i)=>{
    if (i < critical) return 95;       // red
    if (i < critical + unknown) return 80; // yellow-ish
    return 20;                          // green
  });

  return (
    <Grid container spacing={2} sx={{ mt: 1 }}>
      <Grid item xs={12}>
        <Card elevation={0} sx={{ border:'1px solid', borderColor:'grey.200' }}>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography fontWeight={600}>Health Checks</Typography>
              <Stack direction="row" spacing={1} alignItems="center">
                <Chip size="small" color="error" label="Critical" />
                <Chip size="small" color="success" label="Good" />
                <Chip size="small" label="Unknown" variant="outlined" />
              </Stack>
            </Stack>

            <Typography variant="caption" color="text.secondary" sx={{ display:'block', mt: 1 }}>
              {checks} Checks
            </Typography>

            <Box sx={{ mt: 1 }}>
              <DotGrid values={values}/>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
