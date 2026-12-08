"use client";
import { CheckLayoutPermission, LegacyNextLink } from "@/components/Global";
import GiftVoucherCard from "@/components/Info/GiftVoucherCard";
import { useMyAvailable } from "@/swr/use-gift-campaign-customers";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { AppBar, Box, Grid, Toolbar, Typography } from "@mui/material";

function Layout({ children }) {
  return (
    <CheckLayoutPermission permissions="no_permission">
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: (theme) => theme.palette.tertiary.light,
        }}
      >
        {/* Top Navbar */}
        <AppBar
          position="static"
          sx={{
            backgroundColor: (theme) => theme.palette.primary.main,
            boxShadow: "none",
            py: 0.5,
          }}
        >
          <Toolbar>
            <LegacyNextLink href="/gifts">
              <ArrowBackIcon fontSize="large" sx={{ pr: 1 }} />
            </LegacyNextLink>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
              }}
            >
              <Typography
                variant="h6"
                color="tertiary"
                sx={{ fontWeight: "bold", fontSize: "1.25rem" }}
              >
                Accept Gift
              </Typography>
            </Box>
          </Toolbar>
        </AppBar>

        <Box sx={{ p: 3 }}>{children}</Box>
      </Box>
    </CheckLayoutPermission>
  );
}

export default function Page() {
  const { data: data, isValidating: loading } = useMyAvailable(true);

  return (
    <Layout>
      <Grid container spacing={2}>
        <Grid size={12}>
          <Typography
            variant="body2"
            color="primary"
            sx={{ fontWeight: "bold" }}
          >
            These gifts have been assigned to you. Accept each one to receive
            it.
          </Typography>
        </Grid>
        {data.map((row, index) => (
          <Grid size={12} key={index}>
            <LegacyNextLink href={`available_gifts/${row.id}`}>
              <GiftVoucherCard
                title={row.campaign.name}
                detail={row.campaign.description}
                expireDate={row.campaign.gift_valid_until}
                image={
                  (row.campaign?.images || []).length > 0
                    ? row.campaign?.images[0].url
                    : ""
                }
              />
            </LegacyNextLink>
          </Grid>
        ))}
      </Grid>
    </Layout>
  );
}
