// import { useMemo, useState } from "react";
// import {
//   AppBar, Toolbar, IconButton, Typography, Box, Avatar, Menu, MenuItem,
//   InputBase, Badge, Tabs, Tab, Divider, Chip, Tooltip, Select, FormControl, OutlinedInput
// } from "@mui/material";
// import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
// import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
// import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
// import KeyboardCommandKeyRoundedIcon from "@mui/icons-material/KeyboardCommandKeyRounded";
// import { alpha } from "@mui/material/styles";
// import { useScrollTrigger } from "@mui/material";

// function ElevationOnScroll({ children }) {
//   const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 8 });
//   return (
//     <Box sx={{ boxShadow: trigger ? 2 : 0, transition: 'box-shadow 180ms ease' }}>
//       {children}
//     </Box>
//   );
// }

// export default function AppHeader({
//   onSearch,
//   tab = 0,
//   onTabChange,
//   environments = ["Prod", "Stage", "Dev"],
//   valueEnv,
//   onChangeEnv,
//   quickStats = { clusters: 4, servers: 50, alerts: 2 },
// }) {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [search, setSearch] = useState("");

//   const open = Boolean(anchorEl);
//   const tabs = useMemo(
//     () => ["Overview", "Servers", "Replication", "Volumes", "Alerts"],
//     []
//   );

//   return (
//     <ElevationOnScroll>
//       <AppBar position="sticky" color="transparent" elevation={0}>
//         {/* Row 1 — Brand, Env switcher, Search, Actions */}
//         <Toolbar sx={{ gap: 1.5, py: 1.25 }}>
//           {/* Brand */}
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 1 }}>
//             <Box sx={{
//               width: 36, height: 36, borderRadius: 1.5,
//               display: 'grid', placeItems: 'center',
//               bgcolor: (t) => alpha(t.palette.primary.main, 0.14),
//               color: 'primary.main'
//             }}>
//               <StorageRoundedIcon />
//             </Box>
//             <Typography variant="h6" fontWeight={800}>Storage Infra</Typography>
//           </Box>

//           {/* Environment selector */}
//           <FormControl size="small" sx={{ minWidth: 120 }}>
//             <Select
//               value={valueEnv ?? environments[0]}
//               onChange={(e) => onChangeEnv?.(e.target.value)}
//               input={<OutlinedInput />}
//               sx={{
//                 borderRadius: 999,
//                 bgcolor: (t)=>alpha(t.palette.primary.main, 0.06),
//                 '& fieldset': { border: 'none' },
//                 px: 1
//               }}
//             >
//               {environments.map((env) => (
//                 <MenuItem key={env} value={env}>{env}</MenuItem>
//               ))}
//             </Select>
//           </FormControl>

//           {/* Search – expands on focus */}
//           <Box
//             sx={{
//               flex: 1,
//               display: 'flex',
//               alignItems: 'center',
//               mx: { xs: 0.5, md: 2 },
//               px: 1.5,
//               py: 0.75,
//               borderRadius: 999,
//               bgcolor: (t)=>alpha(t.palette.common.black, 0.04),
//               transition: 'all 180ms ease',
//               maxWidth: { xs: '100%', md: 680 },
//               '&:focus-within': {
//                 bgcolor: (t)=>alpha(t.palette.common.black, 0.06),
//                 boxShadow: (t)=>`0 0 0 3px ${alpha(t.palette.primary.main, 0.15)}`
//               }
//             }}
//           >
//             <SearchRoundedIcon fontSize="small" />
//             <InputBase
//               placeholder="Search servers, volumes, clusters…"
//               value={search}
//               onChange={(e) => {
//                 setSearch(e.target.value);
//                 onSearch?.(e.target.value);
//               }}
//               sx={{ ml: 1, flex: 1 }}
//               inputProps={{ 'aria-label': 'global search' }}
//             />
//             <Box sx={{ display: { xs:'none', md:'flex' }, alignItems:'center', gap:0.5, color:'text.secondary' }}>
//               <KeyboardCommandKeyRoundedIcon fontSize="small"/>
//               <Typography variant="caption">K</Typography>
//             </Box>
//           </Box>

//           {/* Actions: notifications + profile */}
//           <Tooltip title="Notifications">
//             <IconButton>
//               <Badge color="error" variant={quickStats.alerts > 0 ? "dot" : undefined}>
//                 <NotificationsNoneRoundedIcon />
//               </Badge>
//             </IconButton>
//           </Tooltip>

//           <IconButton  onClick={(e)=>setAnchorEl(e.currentTarget)}>
//             <Avatar sx={{ width: 32, height: 32 }}>MG</Avatar>
//           </IconButton>
//           <Menu  anchorEl={anchorEl} open={open} onClose={()=>setAnchorEl(null)}>
//             <MenuItem onClick={()=>setAnchorEl(null)}>Profile</MenuItem>
//             <MenuItem onClick={()=>setAnchorEl(null)}>Preferences</MenuItem>
//             <MenuItem onClick={()=>setAnchorEl(null)}>Sign out</MenuItem>
//           </Menu>
//         </Toolbar>

//         {/* Row 2 — Tabs + quick stats */}
//         <Divider />
//         <Toolbar sx={{ py: 0.5, minHeight: 56, gap: 2, flexWrap: 'wrap' }}>
//           <Tabs
//             value={tab}
//             onChange={(_, v)=>onTabChange?.(v)}
//             variant="scrollable"
//             allowScrollButtonsMobile
//             sx={{
//               '.MuiTabs-indicator': { height: 3, borderRadius: 3 }
//             }}
//           >
//             {tabs.map((label, i)=> <Tab key={label} label={label} value={i} />)}
//           </Tabs>

//           <Box sx={{ flex: 1 }} />
//           <Box sx={{ display:'flex', alignItems:'center', gap: 1 }}>
//             <Chip label={`Clusters: ${quickStats.clusters}`} size="small" color="default" variant="outlined"/>
//             <Chip label={`Servers: ${quickStats.servers}`} size="small" color="success" variant="outlined"/>
//             <Chip label={`Alerts: ${quickStats.alerts}`} size="small" color={quickStats.alerts ? 'error' : 'default'}/>
//           </Box>
//         </Toolbar>
//       </AppBar>
//     </ElevationOnScroll>
//   );
// }

import { useMemo, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Avatar,
  Menu,
  MenuItem,
  InputBase,
  Badge,
  Tabs,
  Tab,
  Divider,
  Tooltip,
  Select,
  FormControl,
  OutlinedInput,
  IconButton,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
 import { useScrollTrigger } from "@mui/material";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import KeyboardCommandKeyRoundedIcon from "@mui/icons-material/KeyboardCommandKeyRounded";

function ElevationOnScroll({ children }) {
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 8 });
  return (
    <Box sx={{ boxShadow: trigger ? 2 : 0, transition: "box-shadow 180ms ease" }}>
      {children}
    </Box>
  );
}

export default function AppHeader({
  onSearch,
  tab = 0,
  onTabChange,
  environments = ["Prod", "Stage", "Dev"],
  valueEnv,
  onChangeEnv,
  quickStats = { clusters: 4, servers: 50, alerts: 2 },
}) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [search, setSearch] = useState("");

  const open = Boolean(anchorEl);
  const tabs = useMemo(
    () => ["Overview", "Servers", "Replication", "Volumes", "Alerts"],
    []
  );

  return (
    <ElevationOnScroll>
      <AppBar position="sticky" color="transparent" elevation={0}>
        {/* -------- Top Row: brand + environment + search + icons -------- */}
        <Toolbar
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            py: 1.25,
            px: { xs: 1.5, md: 3 },
          }}
        >
          {/* Left Section - Brand + Environment */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Box
              sx={(t) => ({
                width: 38,
                height: 38,
                borderRadius: 1.5,
                display: "grid",
                placeItems: "center",
                bgcolor: alpha(t.palette.primary.main, 0.14),
                color: "primary.main",
              })}
            >
              <StorageRoundedIcon />
            </Box>
            <Typography variant="h6" fontWeight={800}>
              Storage Infra
            </Typography>

            {/* Environment Selector */}
            <FormControl size="small" sx={{ minWidth: 100 }}>
              <Select
                value={valueEnv ?? environments[0]}
                onChange={(e) => onChangeEnv?.(e.target.value)}
                input={<OutlinedInput />}
                sx={{
                  borderRadius: 999,
                  bgcolor: (t) => alpha(t.palette.primary.main, 0.06),
                  "& fieldset": { border: "none" },
                  px: 1,
                }}
              >
                {environments.map((env) => (
                  <MenuItem key={env} value={env}>
                    {env}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          {/* Center Section - Search Bar */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              mx: 3,
              px: 1.5,
              py: 0.75,
              borderRadius: 999,
              bgcolor: (t) => alpha(t.palette.common.black, 0.04),
              transition: "all 180ms ease",
              maxWidth: 680,
              "&:focus-within": {
                bgcolor: (t) => alpha(t.palette.common.black, 0.06),
                boxShadow: (t) => `0 0 0 3px ${alpha(t.palette.primary.main, 0.15)}`,
              },
            }}
          >
            <SearchRoundedIcon fontSize="small" />
            <InputBase
              placeholder="Search servers, volumes, clusters…"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                onSearch?.(e.target.value);
              }}
              sx={{ ml: 1, flex: 1 }}
              inputProps={{ "aria-label": "global search" }}
            />
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                gap: 0.5,
                color: "text.secondary",
              }}
            >
              <KeyboardCommandKeyRoundedIcon fontSize="small" />
              <Typography variant="caption">K</Typography>
            </Box>
          </Box>

          {/* Right Section - Icons (moved top-right) */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              ml: "auto",
            }}
          >
            {/* Notifications */}
            <Tooltip title="Notifications">
              <IconButton>
                <Badge
                  color="error"
                  variant={quickStats.alerts > 0 ? "dot" : undefined}
                >
                  <NotificationsNoneRoundedIcon />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* Profile */}
            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
              <Avatar sx={{ width: 34, height: 34 }}>MG</Avatar>
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={() => setAnchorEl(null)}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
              <MenuItem>Profile</MenuItem>
              <MenuItem>Preferences</MenuItem>
              <MenuItem>Sign out</MenuItem>
            </Menu>
          </Box>
        </Toolbar>

        {/* -------- Tabs Row (below header) -------- */}
        <Divider />
        <Toolbar
          sx={{
            py: 0.5,
            minHeight: 56,
            gap: 2,
            flexWrap: "wrap",
            px: { xs: 1.5, md: 3 },
          }}
        >
          <Tabs
            value={tab}
            onChange={(_, v) => onTabChange?.(v)}
            variant="scrollable"
            allowScrollButtonsMobile
            sx={{
              ".MuiTabs-indicator": { height: 3, borderRadius: 3 },
            }}
          >
            {tabs.map((label, i) => (
              <Tab key={label} label={label} value={i} />
            ))}
          </Tabs>

          <Box sx={{ flex: 1 }} />
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Clusters: <b>{quickStats.clusters}</b>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Servers: <b>{quickStats.servers}</b>
            </Typography>
            <Typography
              variant="body2"
              color={quickStats.alerts ? "error.main" : "text.secondary"}
            >
              Alerts: <b>{quickStats.alerts}</b>
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>
    </ElevationOnScroll>
  );
}
