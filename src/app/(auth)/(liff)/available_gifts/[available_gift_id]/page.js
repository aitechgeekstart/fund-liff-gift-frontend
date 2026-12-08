"use client";
import {
  Autocomplete,
  Button,
  FormLabel,
  LegacyNextLink,
  LoadingScreen,
  TextField,
} from "@/components/Global";
import GiftVoucherCard from "@/components/Info/GiftVoucherCard";
import { useAuth } from "@/hooks/use-auth";
import { useAddresses } from "@/swr/use-addresses";
import { useGiftCampaignCustomer } from "@/swr/use-gift-campaign-customers";
import InfoIcon from "@mui/icons-material/Info";
import {
  Box,
  Card,
  Checkbox,
  FormControlLabel,
  Grid,
  Typography,
} from "@mui/material";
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
  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const [openAddressForm, setOpenAddressForm] = useState(false);
  const [addressOptions, setAddressOptions] = useImmer({
    districts: [],
    subdistricts: [],
  });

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

  const onFormAddressChange = (key, value) => {
    setFormData((draft) => {
      draft["mailing_address"][key] = value;
    });
  };

  const onMultipleAddressChange = (obj) => {
    setFormData((draft) => {
      Object.entries(obj).forEach(([key, value]) => {
        draft["mailing_address"][key] = value;
      });
    });
  };

  const handleCloseAddressForm = () => {
    setOpenAddressForm(false);
    setFormData({
      ...formData,
      mailing_address: {},
    });
  };

  const handleSetDistrictOptions = (value) => {
    if (!value) return;
    const options = Object.values(value.districts).map((x) => {
      return { id: x.th, label: x.th, value: x };
    });
    setAddressOptions((draft) => {
      draft["districts"] = options;
    });
  };

  const handleSetSubDistrictOptions = (value) => {
    if (!value) return;
    const options = Object.values(value.subdistricts).map((x) => {
      return { id: x.th, label: x.th, value: x };
    });
    setAddressOptions((draft) => {
      draft["subdistricts"] = options;
    });
  };

  const handleRedeem = () => {
    setLoading(true);
    if (formData.fulfillment_type === "physical") {
      setOpenAddressForm(true);
      setLoading(false);
    } else {
      const _params = {
        fulfillment_type: formData.fulfillment_type,
        email: lineUser.customer.email,
      };
      redeem(_params);
    }
  };

  const handleRedeemWithAddress = () => {
    setLoading(true);
    let mailingAddress = formData.mailing_address;
    if (!formData.different_address) {
      mailingAddress = lineUser.customer.mailing_address;
    }
    let _params = {
      fulfillment_type: formData.fulfillment_type,
      email: lineUser.customer.email,
      mailing_address: mailingAddress,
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
      router.push("/successfully_redeemed");
    } else {
      enqueueSnackbar(response.error, {
        variant: "warning",
      });
      setLoading(false);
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
      ) : (
        <Grid container spacing={1}>
          <Grid container spacing={1} size={12} sx={{ px: 2 }}>
            <Grid size={{ xs: 12, sm: 12, md: 12 }} container spacing={0.5}>
              <Grid size={{ xs: 12, sm: 12, md: 12 }}>
                <FormLabel>Recipient</FormLabel>
              </Grid>
              <Grid
                size={{ xs: 10, sm: 10, md: 10 }}
                sx={{
                  border: "1px solid #d8d8d8",
                  padding: "10px",
                  borderRadius: "10px",
                }}
              >
                {`${lineUser.customer.full_name} ${lineUser.customer.mobile_number}`}
              </Grid>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12 }} container spacing={0.5}>
              <Grid size={{ xs: 12, sm: 12, md: 12 }}>
                <FormLabel>Address on file</FormLabel>
              </Grid>
              <Grid
                size={{ xs: 10, sm: 10, md: 10 }}
                sx={{
                  border: "1px solid #d8d8d8",
                  padding: "10px",
                  borderRadius: "10px",
                  textDecoration: formData.different_address
                    ? "line-through solid #686868 1px"
                    : "",
                  color: "#aeaeae",
                  backgroundColor: (theme) => theme.palette.white.main,
                }}
              >
                {lineUser.customer.mailing_address?.full_address}
              </Grid>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.different_address}
                    onChange={(checked) => {
                      onFormChange("different_address", checked.target.checked);
                    }}
                  />
                }
                label="Send to a different address"
              />
            </Grid>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 12 }} container spacing={0.5}>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <FormLabel>No</FormLabel>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <TextField
                value={formData.mailing_address.no}
                helperText={error.no}
                error={!!error.no}
                onChange={(e) => onFormAddressChange("no", e.target.value)}
              />
            </Grid>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 12 }} container spacing={0.5}>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <FormLabel>Room No</FormLabel>
            </Grid>
            <Grid size={{ xs: 6, sm: 6, md: 6 }}>
              <TextField
                value={formData.mailing_address.room_no}
                helperText={error.room_no}
                error={!!error.room_no}
                onChange={(e) => onFormAddressChange("room_no", e.target.value)}
              />
            </Grid>
          </Grid>
          <Grid size={{ xs: 6, sm: 6, md: 6 }} container spacing={0.5}>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <FormLabel>Floor</FormLabel>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <TextField
                value={formData.mailing_address.floor}
                helperText={error.floor}
                error={!!error.floor}
                onChange={(e) => onFormAddressChange("floor", e.target.value)}
              />
            </Grid>
          </Grid>
          <Grid size={{ xs: 6, sm: 6, md: 6 }} container spacing={0.5}>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <FormLabel>Building</FormLabel>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <TextField
                value={formData.mailing_address.building}
                helperText={error.building}
                error={!!error.building}
                onChange={(e) =>
                  onFormAddressChange("building", e.target.value)
                }
              />
            </Grid>
          </Grid>
          <Grid size={{ xs: 6, sm: 6, md: 6 }} container spacing={0.5}>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <FormLabel>Road</FormLabel>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <TextField
                value={formData.mailing_address.road}
                helperText={error.road}
                error={!!error.road}
                onChange={(e) => onFormAddressChange("road", e.target.value)}
              />
            </Grid>
          </Grid>
          <Grid size={{ xs: 6, sm: 6, md: 6 }} container spacing={0.5}>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <FormLabel>Moo</FormLabel>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <TextField
                value={formData.mailing_address.moo}
                helperText={error.moo}
                error={!!error.moo}
                onChange={(e) => onFormAddressChange("moo", e.target.value)}
              />
            </Grid>
          </Grid>
          <Grid size={{ xs: 6, sm: 6, md: 6 }} container spacing={0.5}>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <FormLabel>Soi</FormLabel>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <TextField
                value={formData.mailing_address.soi}
                helperText={error.soi}
                error={!!error.soi}
                onChange={(e) => onFormAddressChange("soi", e.target.value)}
              />
            </Grid>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 12 }} container spacing={0.5}>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <FormLabel>Province</FormLabel>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <Autocomplete
                value={formData.mailing_address.province}
                options={provinceOptions}
                loading={loadingAddresses}
                renderInput={(params) => (
                  <TextField
                    placeholder=""
                    error={!!error.province}
                    helperText={error.province}
                    {...params}
                  />
                )}
                onChange={(e, value) => {
                  onFormAddressChange("province", value?.id);
                  if (!!value?.id) {
                    handleSetDistrictOptions(value.value);
                  }
                  onMultipleAddressChange({
                    district: "",
                    subdistrict: "",
                    postal_code: "",
                  });
                }}
              />
            </Grid>
          </Grid>
          <Grid size={{ xs: 6, sm: 6, md: 6 }} container spacing={0.5}>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <FormLabel>District</FormLabel>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <Autocomplete
                value={formData.mailing_address.district}
                options={addressOptions.districts}
                loading={loadingAddresses}
                renderInput={(params) => (
                  <TextField
                    placeholder=""
                    error={!!error.district}
                    helperText={error.district}
                    {...params}
                  />
                )}
                onChange={(e, value) => {
                  onFormAddressChange("district", value?.id);
                  if (!!value?.id) {
                    handleSetSubDistrictOptions(value.value);
                  }
                  onMultipleAddressChange({
                    subdistrict: "",
                    postal_code: "",
                  });
                }}
              />
            </Grid>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 12 }} container spacing={0.5}>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <FormLabel>Sub-District</FormLabel>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <Autocomplete
                value={formData.mailing_address.subdistrict}
                options={addressOptions.subdistricts}
                loading={loadingAddresses}
                renderInput={(params) => (
                  <TextField
                    placeholder=""
                    error={!!error.subdistrict}
                    helperText={error.subdistrict}
                    {...params}
                  />
                )}
                onChange={(e, value) => {
                  onFormAddressChange("subdistrict", value?.id);
                  if (!!value?.id) {
                    onFormAddressChange("postal_code", value.value.postal_code);
                  }
                }}
              />
            </Grid>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 12 }} container spacing={0.5}>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <FormLabel>Postal Code</FormLabel>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              <TextField
                value={formData.mailing_address.postal_code}
                helperText={error.postal_code}
                error={!!error.postal_code}
                onChange={(e) =>
                  onFormAddressChange("postal_code", e.target.value)
                }
              />
            </Grid>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 12 }}
            container
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Grid
              size={10}
              sx={{
                p: 2.5,
                border: "2px solid #E8E9C8",
                borderRadius: "16px",
                bgcolor: "#F2F4E9",
              }}
            >
              <Typography variant="caption" color="primary">
                <InfoIcon
                  sx={{
                    fontSize: 15,
                    color: "#5B9BD5",
                    lineHeight: 0.5,
                  }}
                />{" "}
                This address is used for this gift delivery only and{" "}
                <strong>will not update your customer profile.</strong> Our
                customer service team may contact you to confirm the delivery
                details.
              </Typography>
            </Grid>
          </Grid>
          <Grid size={12} sx={{ mt: 2, mb: 1 }}>
            <Button loading={loading} onClick={handleRedeemWithAddress}>
              Confirm Delivery
            </Button>
          </Grid>
          <Grid size={12}>
            <Button
              variant="outlined"
              color="primary"
              onClick={handleCloseAddressForm}
            >
              Back
            </Button>
          </Grid>
        </Grid>
      )}
    </>
  );
}
