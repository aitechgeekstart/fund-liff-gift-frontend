"use client";
import { LegacyNextLink, LoadingScreen } from "@/components/Global";
import { useGiftCampaignCustomerCounts } from "@/swr/use-gift-campaign-customers";
import { Box, Grid, Typography } from "@mui/material";
import { isEmpty } from "lodash";

export default function Page() {
  const { data, isValidating } = useGiftCampaignCustomerCounts(true);

  if (isEmpty(data) || (isValidating && isEmpty(data))) {
    return <LoadingScreen />;
  }

  return (
    <Grid container spacing={2}>
      <Grid size={12}>
        <Typography variant="body" color="tertiary" sx={{ fontWeight: "bold" }}>
          View Your Gifts
        </Typography>
      </Grid>
      <Grid size={6}>
        <LegacyNextLink href="available_gifts">
          <Box
            sx={{
              backgroundColor: (theme) => theme.palette.secondary.main,
              borderRadius: "6px",
              padding: "15px",
              height: "150px",
              cursor: "pointer",
            }}
          >
            <Grid container spacing={0.5} sx={{ alignItems: "center" }}>
              <Grid size={9}>
                <Typography
                  variant="body"
                  color="tertiary"
                  sx={{ fontWeight: "bold" }}
                >
                  Your Gift Awaits
                </Typography>
              </Grid>
              <Grid size={3}>
                <Box
                  sx={{
                    backgroundColor: (theme) => theme.palette.tertiary.main,
                    color: (theme) => theme.palette.secondary.main,
                    borderRadius: "5px",
                    padding: "3px",
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  <Typography variant="body" color="primary">
                    {data?.available_count || 0}
                  </Typography>
                </Box>
              </Grid>
              <Grid size={12}>
                <Typography variant="caption" color="tertiary">
                  ของขวัญที่ยืนยันรอรับสิทธิ์
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </LegacyNextLink>
      </Grid>
      <Grid size={6}>
        <LegacyNextLink href="my_gifts">
          <Box
            sx={{
              backgroundColor: (theme) => theme.palette.tertiary.main,
              borderRadius: "6px",
              padding: "15px",
              height: "150px",
            }}
          >
            <Grid container spacing={0.5} sx={{ alignItems: "center" }}>
              <Grid size={9}>
                <Typography
                  variant="body"
                  color="primary"
                  sx={{ fontWeight: "bold" }}
                >
                  Your Received Gift
                </Typography>
              </Grid>
              <Grid size={3}>
                <Box
                  sx={{
                    backgroundColor: (theme) => theme.palette.primary.main,
                    color: (theme) => theme.palette.tertiary.main,
                    borderRadius: "5px",
                    padding: "3px",
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  <Typography variant="body" color="tertiary">
                    {data?.gifts_count || 0}
                  </Typography>
                </Box>
              </Grid>
              <Grid size={12}>
                <Typography variant="caption" color="primary">
                  ของขวัญที่ได้รับแล้ว
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </LegacyNextLink>
      </Grid>
    </Grid>
  );
}
