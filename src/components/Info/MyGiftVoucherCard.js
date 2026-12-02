import { StatusLabel } from "@/components/Global";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Typography,
} from "@mui/material";

const MyGiftVoucherCard = (props) => {
  const { image, title, description, status } = props;
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: "30px",
        bgcolor: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      <CardContent
        sx={{
          padding: "20px",
          "&:last-child": {
            pb: 4,
          },
        }}
      >
        <Grid container spacing={0.5} sx={{ flex: 1, minWidth: 0 }}>
          <Grid size={3}>
            <Box
              sx={{
                width: 60,
                height: 60,
                flexShrink: 0,
                border: "2px solid #333",
                borderRadius: 1.5,
                display: "flex",
                alignSelf: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              <CardMedia
                component="img"
                image={image || "/images/image.png"}
                alt="Gift"
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </Box>
          </Grid>

          <Grid size={6} container spacing={0.5}>
            <Grid size={12}>
              <Typography
                variant="body"
                color="primary"
                sx={{
                  fontWeight: "bold",
                }}
              >
                {title}
              </Typography>
            </Grid>
            <Grid size={12}>
              <Typography
                variant="caption"
                color="primary"
                sx={{
                  color: "#777366",
                  whiteSpace: "pre",
                }}
              >
                {description}
              </Typography>
            </Grid>
          </Grid>

          <Grid size={3} sx={{ display: "flex", justifyContent: "end" }}>
            <StatusLabel label={status} />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default MyGiftVoucherCard;
