// Mock data; wire to your backend later.
export async function fetchReplicationOverview() {
  return {
    totalPairs: 28,
    activePairs: 25,
    laggingPairs: 6,                  // pairs over lag threshold
    health: { totalChecks: 54, good: 52, critical: 1, unknown: 1 },
    mix: { sync: 12, async: 16 },     // optional, if you want to display it later
  };
}

export async function fetchReplicationMetrics() {
  // per-pair lag % (0..100 means relative to your threshold), 50 items to draw a grid
  const lagPct = Array.from({ length: 50 }, () => Math.floor(Math.random() * 100));
  const throughput = Array.from({ length: 50 }, () => +(Math.random() * 300).toFixed(0)); // MB/s
  return { lagPct, throughput };
}

export async function fetchReplicationSessions() {
  return [
    {
      id: "cust-payments",
      mode: "Sync",
      source: "cluster-a:/vol/payments",
      target: "cluster-b:/vol/payments-dr",
      lagMs: 18,
      status: "Healthy",
      tputMBs: 210,
      lastSnap: "5 min ago",
    },
    {
      id: "logs-archive",
      mode: "Async",
      source: "cluster-a:/vol/logs",
      target: "cluster-c:/vol/logs-arc",
      lagMs: 1490,
      status: "Warning",
      tputMBs: 45,
      lastSnap: "12 min ago",
    },
    {
      id: "user-media",
      mode: "Async",
      source: "cluster-d:/vol/media",
      target: "cluster-e:/vol/media-dr",
      lagMs: 5200,
      status: "Critical",
      tputMBs: 9,
      lastSnap: "28 min ago",
    },
  ];
}
