import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import { startCase } from "lodash";

const StyledChip = styled((props) => <Chip {...props} />)((props) => ({
  ...(props.fullwidth === "true" && {
    width: "100%",
    textAlign: "center",
  }),
  fontWeight: "bold",
  fontSize: "12px",
  padding: "13px 3px",
}));

export default function StatusLabel(props) {
  const {
    label,
    color,
    text,
    justifyContent = "center",
    fullWidth = false,
    variant = "outlined",
    ...others
  } = props;
  const statusText = () => {
    if (!!text) {
      return text;
    } else {
      return startCase(label);
    }
  };
  const statusColor = () => {
    switch (label?.toLowerCase()) {
      case "active":
      case "approved":
      case "confirmed":
      case "complete":
        return "success";
      case "redeemed":
        return "warning";
      case "copy":
        return "primary";
      case "inactive":
      case "deleted":
      case "cancelled":
      case "rejected":
        return "error";
      case "draft":
      case "created":
      case "disapproved":
        return "grey";
      default:
        return color;
    }
  };

  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{
        ...(fullWidth && {
          width: "100%",
          textAlign: "center",
          justifyContent: justifyContent,
        }),
      }}
    >
      <StyledChip
        label={statusText()}
        color={statusColor()}
        size="small"
        fullwidth={fullWidth.toString()}
        variant={variant}
        {...others}
      />
    </Stack>
  );
}
