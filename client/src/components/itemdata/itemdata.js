import PropTypes from "prop-types";
// @mui
import { Grid, Typography } from "@mui/material";
import SoftTypography from "components/SoftTypography";

ItemData.prototype = {
  itemLabel: PropTypes.string.isRequired,
  itemValue: PropTypes.array,
  objectKey: PropTypes.string,
  objectValue: PropTypes.string,
  sx: PropTypes.any,
};

function ItemData({ itemLabel, itemValue, objectKey, objectValue, sx }) {
  const checkDataType = (value) => {
    // data array
    if (Array.isArray(value) && !value.length) {
      return <SoftTypography>{"-"}</SoftTypography>;
    }

    if (Array.isArray(value)) {
      return value.map((item) => (
        <SoftTypography key={item[objectKey]}>{item[objectValue]}</SoftTypography>
      ));
    }

    return <SoftTypography>{value ?? "-"}</SoftTypography>;
  };

  return (
    <Grid container sx={{ marginTop: 1, ...sx }}>
      <Grid item sm={3} xs={12}>
        <SoftTypography variant="subtitle1">{itemLabel}</SoftTypography>
      </Grid>
      <Grid>{checkDataType(itemValue)}</Grid>
    </Grid>
  );
}

export default ItemData;
