import { useEffect, useMemo, useState } from 'react';
import { Box, Grid } from '@mui/material';
import DashboardLayout from '../layout/DashboardLayout';
import SearchInput from '../common/SearchInput';
import ServerSummaryCards from './ServerSummaryCards';
import UtilizationSection from './UtilizationSection';
import HealthSection from './HealthSection';
import ServersTable from './ServersTable';
import { fetchServerOverview, fetchUtilizations,fetchHosts } from '../../api/serverapi';

export default function ServerDashboard() {
  const [overview, setOverview] = useState(null);
  const [util, setUtil] = useState(null);
  const [hosts, setHosts] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    (async () => {
      const [o, u, h] = await Promise.all([
        fetchServerOverview(),
        fetchUtilizations(),
        fetchHosts(),
      ]);
      setOverview(o);
      setUtil(u);
      setHosts(h);
    })();
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return hosts;
    return hosts.filter(x => x.id.toLowerCase().includes(q));
  }, [hosts, query]);

  return (
    <DashboardLayout>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <ServerSummaryCards overview={overview}/>
        </Grid>

        <Grid item xs={12}>
          <UtilizationSection data={util}/>
        </Grid>

        <Grid item xs={12}>
          <HealthSection
            checks={overview?.health?.totalChecks || 0}
            good={overview?.health?.good || 0}
            critical={overview?.health?.critical || 0}
            unknown={overview?.health?.unknown || 0}
          />
          
        </Grid>
 <Grid item xs={12}>
          <HealthSection
            checks={overview?.health?.totalChecks || 0}
            good={overview?.health?.good || 0}
            critical={overview?.health?.critical || 0}
            unknown={overview?.health?.unknown || 0}
          />
          
        </Grid>
 <Grid item xs={12}>
          <HealthSection
            checks={overview?.health?.totalChecks || 0}
            good={overview?.health?.good || 0}
            critical={overview?.health?.critical || 0}
            unknown={overview?.health?.unknown || 0}
          />
          
        </Grid>

        <Grid item xs={12}>
          <Box sx={{ mb: 1 }}>
            <SearchInput value={query} onChange={setQuery} />
          </Box>
          <ServersTable rows={filtered}/>
        </Grid>
      </Grid>
    </DashboardLayout>
  );
}
