"use client";
import { LegacyNextLink, LoadingScreen } from "@/components/Global";
import MyGiftVoucherCard from "@/components/Info/MyGiftVoucherCard";
import { useMyGifts } from "@/swr/use-gift-campaign-customers";
import { Box, Grid, Tab, Tabs } from "@mui/material";
import { isEmpty } from "lodash";
import { useState } from "react";

const tabOptions = [
  { label: "All", value: "all" },
  { label: "Digital", value: "digital" },
  { label: "Via Post", value: "physical" },
];

export default function Page() {
  const [selectedTab, setSelectedTab] = useState("all");

  const { data: data, isValidating } = useMyGifts(true, {
    ...(selectedTab !== "all" && {
      fulfillment_type: selectedTab,
    }),
  });

  if (isEmpty(data) || (isValidating && isEmpty(data))) {
    return <LoadingScreen />;
  }

  return (
    <Grid container spacing={2}>
      <Grid size={12}>
        <Box
          sx={{
            bgcolor: "#EAE9D9",
            borderRadius: "12px",
            p: 0.7,
            mb: 4,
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
              minHeight: 40,
              "& .MuiTab-root": {
                minHeight: 40,
                borderRadius: "12px",
                color: "#706D5D",
                fontWeight: 600,
                textTransform: "none",
              },
              "& .Mui-selected": {
                bgcolor: "#FFFFFF",
                color: "#292820 !important",
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
              },
            }}
          >
            {tabOptions.map((tab) => (
              <Tab key={tab.value} label={tab.label} value={tab.value} />
            ))}
          </Tabs>
        </Box>
      </Grid>
      {data.map((row, index) => (
        <Grid size={12} key={index}>
          <LegacyNextLink href={`/my_gifts/${row.id}`}>
            <MyGiftVoucherCard
              title={row.campaign.name}
              description={row.campaign.description}
              status={row.status}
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
  );
}
