import { createTheme, alpha } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: '#2F80ED' },
    success: { main: '#2DB55D' },
    warning: { main: '#F2C94C' },
    error:   { main: '#EB5757' },
    info:    { main: '#56CCF2' },
    mode: 'light',
  },
  shape: { borderRadius: 14 },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: ({ theme }) => ({
          background: alpha(theme.palette.background.paper, 0.6),
          backdropFilter: 'saturate(180%) blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: `1px solid ${alpha(theme.palette.common.black, 0.06)}`,
        }),
      },
    },
    MuiButtonBase: {
      defaultProps: { disableRipple: true }, // smoother feel
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          minHeight: 44,
          fontWeight: 600,
        },
      },
    },
  },
});

export default theme;
