"use client";
import DigitalForm from "@/components/Forms/DigitalForm";
import PhysicalForm from "@/components/Forms/PhysicalForm";
import { Button, LegacyNextLink, LoadingScreen } from "@/components/Global";
import GiftVoucherCard from "@/components/Info/GiftVoucherCard";
import { useAuth } from "@/hooks/use-auth";
import { useAddresses } from "@/swr/use-addresses";
import { useGiftCampaignCustomer } from "@/swr/use-gift-campaign-customers";
import { Box, Card, Grid, Typography } from "@mui/material";
import { isEmpty } from "lodash";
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

const disabledStyled = {
  bgcolor: "#e6e6e6",
  color: (theme) => theme.palette.grey.light,
};

const defaultData = {
  different_address: false,
  fulfillment_type: "digital",
  mailing_address: {},
};

export default function Page() {
  const params = useParams();
  const router = useRouter();
  const { fetcherWithAuth, lineUser } = useAuth();
  const { enqueueSnackbar } = useSnackbar();
  const [formData, setFormData] = useImmer(defaultData);
  const [loading, setLoading] = useState(false);
  const [openFulfillmentTypeForm, setOpenFulfillmentTypeForm] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const { data, isValidating } = useGiftCampaignCustomer(
    true,
    params.available_gift_id,
  );

  const { data: addresses, isValidating: loadingAddresses } =
    useAddresses(true);
  const provinceOptions = Object.values(addresses).map((x) => {
    return { id: x.th, label: x.th, value: x };
  });

  if (isEmpty(data) || (isValidating && isEmpty(data))) {
    return <LoadingScreen />;
  }

  const onFormChange = (key, value) => {
    setFormData((draft) => {
      draft[key] = value;
    });
  };

  const handleCloseFulfillmentTypeForm = () => {
    setOpenFulfillmentTypeForm(false);
    setFormData({
      ...formData,
      mailing_address: {},
    });
  };

  const handleRedeem = () => {
    setOpenFulfillmentTypeForm(true);
  };

  const handleRedeemWithAddress = (_mailingAddress, differentAddress) => {
    setLoading(true);
    let mailingAddress = _mailingAddress;
    if (!differentAddress) {
      mailingAddress = lineUser.customer.mailing_address;
    }
    let _params = {
      fulfillment_type: formData.fulfillment_type,
      email: lineUser.customer.email,
      mailing_address: mailingAddress,
    };
    redeem(_params);
  };

  const handleRedeemWithEmail = (_email, differentEmail) => {
    setLoading(true);
    let email = _email;
    if (!differentEmail) {
      email = lineUser.customer.email;
    }
    let _params = {
      fulfillment_type: formData.fulfillment_type,
      email: email,
      mailing_address: lineUser.customer.mailing_address,
    };
    redeem(_params);
  };

  const redeem = async (_params) => {
    const allParams = JSON.stringify(_params);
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
      if (formData.fulfillment_type === "physical") {
        router.push("/successfully_physical_redeemed");
      } else {
        router.push("/successfully_redeemed");
      }
    } else {
      setErrorMessage(response.error);
      enqueueSnackbar(response.error, {
        variant: "warning",
      });
      setLoading(false);
    }
  };

  const fulfillmentTypeForm = () => {
    if (formData.fulfillment_type === "physical") {
      return (
        <PhysicalForm
          initialData={lineUser.customer}
          provinceOptions={provinceOptions}
          submit={handleRedeemWithAddress}
          routerBack={handleCloseFulfillmentTypeForm}
          loading={loading}
          loadingAddresses={loadingAddresses}
          errorMessage={errorMessage}
        />
      );
    } else {
      return (
        <DigitalForm
          initialData={lineUser.customer}
          submit={handleRedeemWithEmail}
          routerBack={handleCloseFulfillmentTypeForm}
          loading={loading}
          errorMessage={errorMessage}
        />
      );
    }
  };

  return (
    <>
      {openFulfillmentTypeForm ? (
        fulfillmentTypeForm()
      ) : (
        <Grid container spacing={2}>
          <Grid size={12}>
            <GiftVoucherCard
              title={data.campaign.name}
              detail={data.campaign.description}
              expireDate={data.campaign.gift_valid_until}
              image={
                (data.campaign?.images || []).length > 0
                  ? data.campaign?.images[0].url
                  : ""
              }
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
          {data.isDigitalType() && (
            <Grid size={12}>
              <Card
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 2,
                  width: "100%",
                  boxSizing: "border-box",
                  ...selectStyled,
                  ...(formData.fulfillment_type === "digital" &&
                    selectedStyled),
                  ...(!data.isDigitalInStock() && disabledStyled),
                }}
                onClick={() => {
                  if (data.isDigitalInStock()) {
                    onFormChange("fulfillment_type", "digital");
                  }
                }}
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
          )}
          {data.isPhysicalType() && (
            <Grid size={12}>
              <Card
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 2,
                  width: "100%",
                  boxSizing: "border-box",
                  ...selectStyled,
                  ...(formData.fulfillment_type === "physical" &&
                    selectedStyled),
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
          )}
          <Grid size={12}>
            <Button loading={loading} onClick={handleRedeem}>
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
      )}
    </>
  );
}
