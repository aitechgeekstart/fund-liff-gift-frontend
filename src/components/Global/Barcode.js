"use client";

import JsBarcode from "jsbarcode";
import { useEffect, useRef } from "react";

export default function Barcode({
  value,
  format = "CODE128",
  width = 2,
  height = 80,
  displayValue = true,
  fontSize = 14,
  lineColor = "#000000",
  background = "#ffffff",
}) {
  const barcodeRef = useRef(null);

  useEffect(() => {
    if (!value || !barcodeRef.current) return;

    JsBarcode(barcodeRef.current, value, {
      format,
      width,
      height,
      displayValue,
      fontSize,
      lineColor,
      background,
      margin: 10,
    });
  }, [
    value,
    format,
    width,
    height,
    displayValue,
    fontSize,
    lineColor,
    background,
  ]);

  return <svg ref={barcodeRef} />;
}
