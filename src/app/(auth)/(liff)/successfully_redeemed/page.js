"use client";

import { Button, LegacyNextLink } from "@/components/Global";
import { Box, Typography } from "@mui/material";

export default function Page() {
  return (
    <Box
      sx={{
        minHeight: "100dvh",
        bgcolor: "#F7F5EC",
        px: 3,
        boxSizing: "border-box",
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Gift Content */}
      <Box
        sx={{
          width: "100%",
          maxWidth: 650,
          mx: "auto",
          textAlign: "center",
        }}
      >
        {/* Icon */}
        <Box
          sx={{
            width: 100,
            height: 100,
            borderRadius: "50%",
            bgcolor: "#E3EFD9",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: 5,
          }}
        >
          <Box
            component="span"
            sx={{
              fontSize: 50,
              lineHeight: 1,
            }}
          >
            📱
          </Box>
        </Box>

        {/* Title */}
        <Typography
          variant="h5"
          sx={{
            fontWeight: "bold",
            color: "#252525",
            lineHeight: 1.3,
            mb: 2,
          }}
        >
          Digital gift ready!
        </Typography>

        {/* Description */}
        <Typography
          variant="body"
          sx={{
            color: "#777467",
            lineHeight: 1.7,
            mb: 11,
          }}
        >
          Your{" "}
          <Box component="span" sx={{ fontWeight: 700 }}>
            Voucher
          </Box>{" "}
          e-voucher is now in My Gifts.
          <br />
          Open it anytime to show the QR code.
        </Typography>

        {/* Buttons */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
            mt: 8,
          }}
        >
          <LegacyNextLink href="/my_gifts">
            <Button variant="contained" color="primary">
              View my gift
            </Button>
          </LegacyNextLink>

          <LegacyNextLink href="/gifts">
            <Button variant="outlined" color="primary">
              Back to home
            </Button>
          </LegacyNextLink>
        </Box>
      </Box>
    </Box>
  );
}
