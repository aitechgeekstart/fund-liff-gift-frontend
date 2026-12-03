"use client";

import DownloadIcon from "@mui/icons-material/Download";
import { Box, Button, CircularProgress, Typography } from "@mui/material";
import QRCode from "qrcode";
import { useEffect, useState } from "react";

export default function QRCodeImage({
  value = "",
  size = 200,
  color = "#000000",
  backgroundColor = "#FFFFFF",
  errorCorrectionLevel = "H",
  margin = 2,
  downloadable = true,
  fileName = "qrcode.png",
}) {
  const [qrCode, setQrCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const generateQRCode = async () => {
      if (!value) {
        setQrCode("");
        return;
      }

      try {
        setLoading(true);
        setError("");

        const result = await QRCode.toDataURL(value, {
          width: size,
          margin,
          errorCorrectionLevel,
          color: {
            dark: color,
            light: backgroundColor,
          },
        });

        if (active) {
          setQrCode(result);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to generate QR Code");
          setQrCode("");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    generateQRCode();

    return () => {
      active = false;
    };
  }, [value, size, color, backgroundColor, errorCorrectionLevel, margin]);

  const handleDownload = () => {
    if (!qrCode) return;

    const link = document.createElement("a");
    link.href = qrCode;
    link.download = fileName;
    link.click();
  };

  if (!value) return null;

  return (
    <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
      {loading ? (
        <CircularProgress size={30} />
      ) : error ? (
        <Typography color="error" variant="body2">
          {error}
        </Typography>
      ) : qrCode ? (
        <>
          <Box
            component="img"
            src={qrCode}
            alt="QR Code"
            sx={{
              width: size,
              height: size,
              maxWidth: "100%",
              objectFit: "contain",
            }}
          />

          {downloadable && (
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={handleDownload}
            >
              Download QR Code
            </Button>
          )}
        </>
      ) : null}
    </Box>
  );
}
