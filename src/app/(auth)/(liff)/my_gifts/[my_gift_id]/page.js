"use client";
import { LoadingScreen, StatusLabel } from "@/components/Global";
import MyGiftVoucherCard from "@/components/Info/MyGiftVoucherCard";
import dayjs from "@/helpers/dayjs";
import { useMyGifts } from "@/swr/use-gift-campaign-customers";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Card, CardContent, Divider, Grid, Typography } from "@mui/material";
import { find, isEmpty } from "lodash";
import { useParams } from "next/navigation";
import { useState } from "react";

export default function Page() {
  const params = useParams();
  const [copied, setCopied] = useState(false);
  const { data: myGifts, isValidating } = useMyGifts(true);
  const data = find(myGifts, ["id", params.my_gift_id]);

  if (isEmpty(myGifts) || (isValidating && isEmpty(myGifts))) {
    return <LoadingScreen />;
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(data.tracking_number);
      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  return (
    <Grid container spacing={2}>
      <Grid size={12}>
        <MyGiftVoucherCard
          title={data.campaign.name}
          description={data.campaign.description}
          status={data.status}
          image={data.images && data.images[0].url}
        />
      </Grid>

      <Grid size={12}>
        <Card
          elevation={0}
          sx={{
            borderRadius: "30px",
            bgcolor: "#FFFFFF",
            overflow: "hidden",
          }}
        >
          <CardContent>
            <Grid container spacing={0.5} sx={{ flex: 1, minWidth: 0 }}>
              <Grid size={12}>
                <Typography variant="body2" color="primary">
                  Tracking number : Thailand Post EMS
                </Typography>
              </Grid>
              <Grid size={12} container spacing={1}>
                <Grid size={8}>
                  <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                    {data.tracking_number}
                  </Typography>
                </Grid>
                <Grid size={3} sx={{ display: "flex", justifyContent: "end" }}>
                  {copied ? (
                    <CheckCircleIcon color="success" />
                  ) : (
                    <StatusLabel
                      label="Copy"
                      onClick={handleCopy}
                      variant="outlined"
                      sx={{ borderRadius: "6px", fontWeight: "bold" }}
                    />
                  )}
                </Grid>
              </Grid>
              <Grid size={12} sx={{ pb: 2, pt: 1 }}>
                <Divider
                  sx={{
                    border: 0,
                    height: "1px",
                    backgroundImage: (theme) =>
                      `repeating-linear-gradient(to right, ${theme.palette.primary.light} 0 4px, transparent 4px 8px)`,
                  }}
                />
              </Grid>
              <Grid size={12}>
                <Typography
                  variant="body2"
                  color="primary"
                  sx={{ fontWeight: "bold" }}
                >
                  📍 {data.recipient_full_name}
                </Typography>
              </Grid>
              <Grid size={12}>
                <Typography variant="body2" color="primary">
                  {data.shipping_address.full_address}
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      <Grid size={12}>
        <Card
          elevation={0}
          sx={{
            borderRadius: "30px",
            bgcolor: "#FFFFFF",
            overflow: "hidden",
          }}
        >
          <CardContent>
            <Grid container spacing={0.5} sx={{ flex: 1, minWidth: 0 }}>
              <Grid
                size={12}
                container
                spacing={1}
                sx={{
                  backgroundColor: (theme) => theme.palette.primary.light,
                  borderRadius: "20px",
                  padding: "20px",
                  mb: 2,
                }}
              >
                <Grid size={8}>
                  <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                    {data.tracking_number || data.id}
                  </Typography>
                </Grid>
                <Grid size={3} sx={{ display: "flex", justifyContent: "end" }}>
                  {copied ? (
                    <CheckCircleIcon color="success" />
                  ) : (
                    <StatusLabel
                      label="Copy"
                      onClick={handleCopy}
                      sx={{ borderRadius: "6px", fontWeight: "bold" }}
                    />
                  )}
                </Grid>
              </Grid>

              <Grid size={6}>
                <Typography variant="body2" color="primary">
                  Accepted{" "}
                  <strong>
                    {dayjs(data.campaign.gift_valid_from).format("D MMM YYYY")}
                  </strong>
                </Typography>
              </Grid>
              <Grid size={6}>
                <Typography variant="body2" color="primary">
                  Valid until{" "}
                  <strong>
                    {dayjs(data.campaign.gift_valid_until).format("D MMM YYYY")}
                  </strong>
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
