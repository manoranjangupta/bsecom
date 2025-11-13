import { useEffect, useState } from "react";
import DashboardLayout from "../layout/DashboardLayout";
import ReplicationSummaryCards from "./ReplicationSummaryCards";
import ReplicationMetrics from "./ReplicationMetrics";
import ReplicationTable from "./ReplicationTable";
import { fetchReplicationOverview, fetchReplicationMetrics, fetchReplicationSessions } from "../../api/replicationApi";

export default function ReplicationDashboard() {
  const [overview, setOverview] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [rows, setRows] = useState([]);

  useEffect(() => {
    (async () => {
      const [o, m, r] = await Promise.all([
        fetchReplicationOverview(),
        fetchReplicationMetrics(),
        fetchReplicationSessions(),
      ]);
      setOverview(o); setMetrics(m); setRows(r);
    })();
  }, []);

  return (
    <DashboardLayout width={652}>
      <ReplicationSummaryCards overview={overview}/>
      <ReplicationMetrics metrics={metrics}/>
      <ReplicationTable rows={rows}/>
    </DashboardLayout>
  );
}
