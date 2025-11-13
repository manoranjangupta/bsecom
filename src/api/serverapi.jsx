// Simulated API calls. Replace with real fetch/axios later.
export async function fetchServerOverview() {
  return {
    totalServers: 50,
    hotServers: 1,
    underUtilized: 35,
    health: { totalChecks: 67, good: 67, critical: 0, unknown: 0 },
  };
}

export async function fetchUtilizations() {
  // 50 servers each metric 0..100
  const make = () => Array.from({ length: 50 }, () => Math.floor(Math.random()*100));
  return {
    cpu: make(),
    memory: make(),
    disk: make(),
    ioWait: Array.from({length: 50}, () => +(Math.random()*2.5).toFixed(2)),
    load15: Array.from({length: 50}, () => +(Math.random()*20).toFixed(2)),
  };
}

export async function fetchHosts() {
  const rows = [
    { id: 'redis-server', cpu: 98.4, memGB: 6.4, memPct: 64.0, diskPct: 56.4, ioWait: 1.18, load15: 16.25 },
    { id: 'mongodb-4',   cpu: 50.82, memGB: 1.8, memPct: 36.0, diskPct: 79.55, ioWait: 0.61, load15: 1.06 },
  ];
  return rows;
}
