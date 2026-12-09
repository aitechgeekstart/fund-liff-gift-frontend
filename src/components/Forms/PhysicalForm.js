import AddressForm from "@/components/Forms/AddressForm";
import { Button, FormLabel } from "@/components/Global";
import { Alert, Checkbox, FormControlLabel, Grid } from "@mui/material";
import { useState } from "react";

export default function PhysicalForm(props) {
  const {
    initialData,
    provinceOptions,
    loadingAddresses,
    loading,
    submit,
    routerBack,
    errorMessage,
  } = props;
  const [differenceAddress, setDifferenceAddress] = useState(false);

  const handleSubmit = (_params = {}) => {
    submit(_params, differenceAddress);
  };

  return (
    <Grid container spacing={1}>
      <Grid container spacing={1} size={12}>
        <Grid size={{ xs: 12, sm: 12, md: 12 }} container spacing={0.5}>
          <Grid size={{ xs: 12, sm: 12, md: 12 }}>
            <FormLabel>Recipient</FormLabel>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 12 }}
            sx={{
              border: "1px solid #d8d8d8",
              padding: "10px",
              borderRadius: "10px",
            }}
          >
            {`${initialData.full_name} ${initialData.mobile_number}`}
          </Grid>
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 12 }} container spacing={0.5}>
          <Grid size={{ xs: 12, sm: 12, md: 12 }}>
            <FormLabel>Address on file</FormLabel>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 12 }}
            sx={{
              border: "1px solid #d8d8d8",
              padding: "10px",
              borderRadius: "10px",
              textDecoration: differenceAddress
                ? "line-through solid #686868 1px"
                : "",
              color: "#aeaeae",
              backgroundColor: (theme) => theme.palette.white.main,
            }}
          >
            {initialData.mailing_address?.full_address}
          </Grid>
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 12 }}>
          <FormControlLabel
            control={
              <Checkbox
                checked={differenceAddress}
                onChange={(e) => {
                  setDifferenceAddress(e.target.checked);
                }}
              />
            }
            label="Send to a difference address"
          />
        </Grid>
        {errorMessage && (
          <Grid size={{ xs: 12, sm: 12, md: 12 }}>
            <Alert severity="error" sx={{ mb: 2 }}>
              {errorMessage}
            </Alert>
          </Grid>
        )}
      </Grid>
      {differenceAddress ? (
        <AddressForm
          provinceOptions={provinceOptions}
          submit={handleSubmit}
          routerBack={routerBack}
          loading={loading}
          loadingAddresses={loadingAddresses}
        />
      ) : (
        <>
          <Grid size={12} sx={{ mt: 2, mb: 1 }}>
            <Button loading={loading} onClick={handleSubmit}>
              Confirm Delivery
            </Button>
          </Grid>
          <Grid size={12}>
            <Button variant="outlined" color="primary" onClick={routerBack}>
              Back
            </Button>
          </Grid>
        </>
      )}
    </Grid>
  );
}
