"use client";
import {
  Button,
  FormLabel,
  LegacyNextLink,
  LoadingScreen,
  TextField,
} from "@/components/Global";
import GiftVoucherCard from "@/components/Info/GiftVoucherCard";
import { useAuth } from "@/hooks/use-auth";
import { useMyAvailable } from "@/swr/use-gift-campaign-customers";
import { Box, Card, Grid, Typography } from "@mui/material";
import { find, isEmpty } from "lodash";
import { useParams, useRouter } from "next/navigation";
import { useSnackbar } from "notistack";
import { useState } from "react";
import { useImmer } from "use-immer";

const selectStyled = {
  bgcolor: (theme) => theme.palette.white.main,
  color: (theme) => theme.palette.primary.main,
};

const selectedStyled = {
  bgcolor: (theme) => theme.palette.primary.main,
  color: (theme) => theme.palette.tertiary.main,
};

const defaultData = {
  fulfillment_type: "digital",
};

export default function Page() {
  const params = useParams();
  const router = useRouter();
  const { fetcherWithAuth, lineUser } = useAuth();
  const { enqueueSnackbar } = useSnackbar();
  const [formData, setFormData] = useImmer(defaultData);
  const [loading, setLoading] = useState(false);
  const [openAddressForm, setOpenAddressForm] = useState(false);

  const { data: available, isValidating } = useMyAvailable(true);
  const data = find(available, ["id", params.available_gift_id]);

  if (isEmpty(available) || (isValidating && isEmpty(available))) {
    return <LoadingScreen />;
  }

  const onFormChange = (key, value) => {
    setFormData((draft) => {
      draft[key] = value;
    });
  };

  const redeem = async () => {
    setLoading(true);
    if (formData.fulfillment_type === "physical") {
      setOpenAddressForm(true);
    } else {
      const allParams = JSON.stringify({
        fulfillment_type: formData.fulfillment_type,
        email: lineUser.customer.email,
      });
      const response = await fetcherWithAuth(
        `/api/v1/liff/gift_campaign_customers/${params.available_gift_id}/redeem`,
        {
          method: "POST",
          body: allParams,
        },
      );

      if (response && response.success) {
        enqueueSnackbar("Redeemed", {
          variant: "success",
        });
        setLoading(false);
        router.push("/successfully_redeemed");
      } else {
        enqueueSnackbar(response.error, {
          variant: "warning",
        });
        setLoading(false);
      }
    }
  };

  return (
    <>
      {!openAddressForm ? (
        <Grid container spacing={2}>
          <Grid size={12}>
            <GiftVoucherCard
              title={data.campaign.name}
              detail={data.campaign.description}
              expireDate={data.campaign.gift_valid_until}
              image={data.campaign.images[0]}
            />
          </Grid>
          <Grid size={12}>
            <Typography
              variant="h5"
              color="primary"
              sx={{ fontWeight: "bold" }}
            >
              Choose redemption
            </Typography>
          </Grid>
          <Grid size={12}>
            <Card
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 2,
                width: "100%",
                boxSizing: "border-box",
                ...selectStyled,
                ...(formData.fulfillment_type === "digital" && selectedStyled),
              }}
              onClick={() => onFormChange("fulfillment_type", "digital")}
            >
              <Box>
                <Typography variant="body" sx={{ fontWeight: "bold" }}>
                  Accept by Digital
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption">
                  The digital gift will send to your email
                </Typography>
              </Box>
            </Card>
          </Grid>
          <Grid size={12}>
            <Card
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 2,
                width: "100%",
                boxSizing: "border-box",
                ...selectStyled,
                ...(formData.fulfillment_type === "physical" && selectedStyled),
              }}
              onClick={() => onFormChange("fulfillment_type", "physical")}
            >
              <Box>
                <Typography variant="body" sx={{ fontWeight: "bold" }}>
                  Accept by Post
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption">
                  Deliver in 3-5 business days
                </Typography>
              </Box>
            </Card>
          </Grid>
          <Grid size={12}>
            <Button loading={loading} onClick={redeem}>
              Confirm
            </Button>
          </Grid>
          <Grid size={12}>
            <LegacyNextLink href="/available_gifts">
              <Button variant="outlined" color="primary">
                Back
              </Button>
            </LegacyNextLink>
          </Grid>
        </Grid>
      ) : (
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 12, md: 12 }} container>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <FormLabel>Recipient</FormLabel>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <TextField
                value={`${lineUser.customer.full_name} ${lineUser.customer.mobile_number}`}
                disabled
                sx={{
                  "&.Mui-disabled": { backgroundColor: "inherit !important" },
                }}
              />
            </Grid>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 12 }} container>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <FormLabel>Address on file</FormLabel>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <TextField
                multiline
                rows={3}
                sx={{ whiteSpace: "pre" }}
                value={lineUser.customer.mailing_address?.full_address}
                disabled
              />
            </Grid>
          </Grid>
        </Grid>
      )}
    </>
  );
}
