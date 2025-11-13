import { useState } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme/theme";
import AppHeader from "./components/layout/AppHeader";
import ServerDashboard from "./components/servers/ServerDashboard";
import ReplicationDashboard from "./components/replication/ReplicationDashboard"

export default function App() {
  const [globalQuery, setGlobalQuery] = useState("");
  const [tab, setTab] = useState(0);
  const [env, setEnv] = useState("Prod");

  return (
    // <ThemeProvider theme={theme}>
    //   <CssBaseline />
    //   <AppHeader
    //     onSearch={setGlobalQuery}
    //     tab={tab}
    //     onTabChange={setTab}
    //     valueEnv={env}
    //     onChangeEnv={setEnv}
    //     quickStats={{ clusters: 4, servers: 50, alerts: 2 }}
    //   />
    //   <ServerDashboard globalQuery={globalQuery} />
    // </ThemeProvider>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppHeader
        onSearch={setGlobalQuery}
        tab={tab}
        onTabChange={setTab}
        valueEnv={env}
        onChangeEnv={setEnv}
        quickStats={{ clusters: 4, servers: 50, alerts: 2 }}
      />
      {tab === 2 ? (
        <ReplicationDashboard />
      ) : (
        <ServerDashboard globalQuery={globalQuery} />
      )}
    </ThemeProvider>
  );
}
