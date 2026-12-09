import { Button, FormLabel, TextField } from "@/components/Global";
import InfoIcon from "@mui/icons-material/Info";
import {
  Alert,
  Checkbox,
  FormControlLabel,
  Grid,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useImmer } from "use-immer";

const defaultData = {
  difference_email: false,
  email: "",
};

export default function DigitalForm(props) {
  const { initialData, loading, submit, routerBack, errorMessage } = props;
  const [error, setError] = useState({});
  const [formData, setFormData] = useImmer(defaultData);

  const onFormChange = (key, value) => {
    setFormData((draft) => {
      draft[key] = value;
    });
  };

  const handleSubmit = () => {
    submit(formData.email, formData.difference_email);
  };

  return (
    <Grid container spacing={1} size={12}>
      <Grid size={{ xs: 12, sm: 12, md: 12 }} container spacing={1}>
        <Grid size={{ xs: 12, sm: 12, md: 12 }}>
          <FormLabel>Current Email</FormLabel>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 12 }}
          sx={{
            border: "1px solid #d8d8d8",
            padding: "10px",
            borderRadius: "10px",
          }}
        >
          {initialData.email}
        </Grid>
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 12 }}>
        <FormControlLabel
          control={
            <Checkbox
              checked={formData.difference_email}
              onChange={(e) => {
                onFormChange("difference_email", e.target.checked);
              }}
            />
          }
          label="Send to a difference email"
        />
      </Grid>
      {errorMessage && (
        <Grid size={{ xs: 12, sm: 12, md: 12 }}>
          <Alert severity="error" sx={{ mb: 2 }}>
            {errorMessage}
          </Alert>
        </Grid>
      )}
      {formData.difference_email && (
        <>
          <Grid size={{ xs: 12, sm: 12, md: 12 }} sx={{ padding: "10px 0" }}>
            <TextField
              value={formData.email}
              helperText={error.email}
              error={!!error.email}
              onChange={(e) => onFormChange("email", e.target.value)}
            />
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
              size={12}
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
                This email address is used for this gift delivery only and{" "}
                <strong>will not update your customer profile.</strong> Our
                customer service team may contact you to confirm the delivery
                details.
              </Typography>
            </Grid>
          </Grid>
        </>
      )}
      <Grid size={12} sx={{ mt: 8 }}>
        <Button loading={loading} onClick={handleSubmit}>
          Confirm Email
        </Button>
      </Grid>
      <Grid size={12}>
        <Button variant="outlined" color="primary" onClick={routerBack}>
          Back
        </Button>
      </Grid>
    </Grid>
  );
}
