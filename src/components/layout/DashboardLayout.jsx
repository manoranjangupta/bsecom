// src/components/layout/DashboardLayout.jsx
import { Box, Container } from "@mui/material";
export default function DashboardLayout({ children }) {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.100" }}>
      <Container maxWidth={false} sx={{ px: { xs: 2, sm: 3, md: 5 }, py: 3 }}>
        {children}
      </Container>
    </Box>
  );
}
