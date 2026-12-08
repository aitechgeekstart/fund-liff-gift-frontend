"use client";
import {
  Barcode,
  LoadingScreen,
  QRCode,
  StatusLabel,
} from "@/components/Global";
import MyGiftVoucherCard from "@/components/Info/MyGiftVoucherCard";
import { useGiftCampaignCustomer } from "@/swr/use-gift-campaign-customers";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import {
  Box,
  Card,
  CardContent,
  Divider,
  Grid,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { isEmpty } from "lodash";
import { useParams } from "next/navigation";
import { useState } from "react";

export default function Page() {
  const params = useParams();
  const [copied, setCopied] = useState(false);
  const [selectedTab, setSelectedTab] = useState("qr");
  const { data, isValidating } = useGiftCampaignCustomer(
    true,
    params.my_gift_id,
  );

  if (isEmpty(data) || (isValidating && isEmpty(data))) {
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
      {data.fulfillment_type === "physical" ? (
        <>
          <Grid size={12}>
            <MyGiftVoucherCard
              title={data.campaign.name}
              description={data.campaign.description}
              status={data.status}
              image={
                (data.campaign?.images || []).length > 0
                  ? data.campaign?.images[0].url
                  : ""
              }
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
                <Grid
                  container
                  spacing={0.5}
                  sx={{ flex: 1, minWidth: 0, padding: "5px" }}
                >
                  <Grid size={12}>
                    <Typography variant="body2" color="primary">
                      Tracking number
                    </Typography>
                  </Grid>
                  <Grid size={12} container spacing={1}>
                    <Grid size={9}>
                      {!!data.tracking_number ? (
                        <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                          {data.tracking_number}
                        </Typography>
                      ) : (
                        <Typography
                          variant="body"
                          color="error"
                          sx={{ fontWeight: "bold" }}
                        >
                          Tracking Number will show when admin fill
                        </Typography>
                      )}
                    </Grid>
                    <Grid
                      size={3}
                      sx={{ display: "flex", justifyContent: "end" }}
                    >
                      {copied ? (
                        <CheckCircleIcon color="success" />
                      ) : (
                        <StatusLabel
                          label="Copy"
                          onClick={handleCopy}
                          variant="outlined"
                          sx={{
                            borderRadius: "8px",
                            fontWeight: "bold",
                            fontSize: "12px",
                            padding: "13px 3px",
                          }}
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
                      {data.mailing_address?.full_address}
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </>
      ) : (
        <>
          <Grid size={12}>
            <Card
              elevation={0}
              sx={{
                borderRadius: "30px",
                backgroundColor: "#927552",
                background:
                  "linear-gradient(90deg,rgba(120, 89, 54, 1) 0%, rgba(152, 122, 86, 1) 90%)",
                padding: "2px",
              }}
            >
              <CardContent>
                <Grid container spacing={0.5} sx={{ flex: 1, minWidth: 0 }}>
                  <Grid
                    size={12}
                    container
                    spacing={1}
                    sx={{
                      backgroundColor: "#7f5f39",
                      padding: "50px 20px",
                    }}
                  >
                    <Grid size={12}>
                      <Typography
                        variant="h5"
                        color="white"
                        sx={{ fontWeight: "bold" }}
                      >
                        {data.campaign?.name}
                      </Typography>
                    </Grid>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {data.digital_codes.length > 0 ? (
            <>
              <Grid size={12}>
                <Box
                  sx={{
                    backgroundColor: (theme) => theme.palette.primary.light,
                    color: (theme) => theme.palette.primary.main,
                    borderRadius: "5px",
                    p: 0.7,
                    mb: 1,
                  }}
                >
                  <Tabs
                    value={selectedTab}
                    onChange={(_, value) => setSelectedTab(value)}
                    variant="fullWidth"
                    slotProps={{
                      indicator: {
                        sx: {
                          display: "none",
                        },
                      },
                    }}
                    sx={{
                      "& .MuiTab-root": {
                        borderRadius: "5px",
                        height: "20px",
                        fontWeight: 600,
                        textTransform: "none",
                      },
                      "& .MuiTab-root.Mui-selected": {
                        backgroundColor: (theme) => theme.palette.primary.main,
                        color: (theme) => theme.palette.tertiary.main,
                        boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
                      },
                    }}
                  >
                    <Tab value="qr" label="QR Code" />
                    <Tab value="barcode" label="Barcode" />
                  </Tabs>
                </Box>
              </Grid>
              {selectedTab === "qr" && (
                <>
                  {data.digital_codes.map((code) => (
                    <Grid
                      key={code}
                      size={12}
                      container
                      spacing={1}
                      sx={{
                        justifyContent: "center",
                        backgroundColor: "#ffff",
                        padding: "20px 0",
                      }}
                    >
                      <Grid
                        size={12}
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        <QRCode
                          value={code}
                          size={350}
                          errorCorrectionLevel="H"
                          downloadable={false}
                        />
                      </Grid>
                      <Grid
                        size={12}
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        <Typography
                          variant="body1"
                          color="primary"
                          sx={{ fontWeight: "bold" }}
                        >
                          {code}
                        </Typography>
                      </Grid>
                    </Grid>
                  ))}
                </>
              )}
              {selectedTab === "barcode" && (
                <>
                  {data.digital_codes.map((code) => (
                    <Grid
                      key={code}
                      size={12}
                      container
                      spacing={4}
                      sx={{
                        justifyContent: "center",
                        backgroundColor: "#ffff",
                        padding: "15px 0",
                      }}
                    >
                      <Grid
                        size={12}
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          marginTop: "40px",
                        }}
                      >
                        <Barcode
                          value={code}
                          format="CODE128"
                          width={4}
                          height={100}
                          displayValue={false}
                          fontSize={14}
                        />
                      </Grid>
                      <Grid
                        size={12}
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        <Typography
                          variant="body1"
                          color="primary"
                          sx={{ fontWeight: "bold" }}
                        >
                          {code}
                        </Typography>
                      </Grid>
                    </Grid>
                  ))}
                </>
              )}
            </>
          ) : (
            <Grid size={12}>
              <Card
                elevation={0}
                sx={{
                  borderRadius: "3px",
                  backgroundColor: (theme) => theme.palette.primary.light,
                  padding: "5px 2px",
                  height: "250px",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <CardContent>
                  <Box>
                    <Typography
                      variant="body1"
                      color="primary"
                      sx={{ fontWeight: "bold" }}
                    >
                      Gift is not ready yet.
                    </Typography>
                  </Box>
                  <Box>
                    <Typography
                      variant="body1"
                      color="primary"
                      sx={{ fontWeight: "bold" }}
                    >
                      After the gift is ready we will send message to let you
                      know again.
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          )}
        </>
      )}
    </Grid>
  );
}
