import PropTypes from "prop-types";

// @mui material components
import Icon from "@mui/material/Icon";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftButton from "components/SoftButton";

function Tagihan({ name, tempatLahir, tglLahir, noGutter }) {
  return (
    <SoftBox
      component="li"
      display="flex"
      justifyContent="space-between"
      alignItems="flex-start"
      bgColor="grey-100"
      borderRadius="lg"
      p={3}
      mb={noGutter ? 0 : 1}
      mt={2}
      width="100%"
      maxwidth="100%"
    >
      <SoftBox width="100%" display="flex" flexDirection="column">
        <SoftBox
          display="flex"
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          flexDirection={{ xs: "column", sm: "row" }}
          mb={2}
        >
          <SoftTypography variant="button" fontWeight="medium" textTransform="capitalize">
            Nama:&nbsp;&nbsp;&nbsp;
            <SoftTypography variant="button" fontWeight="medium" textTransform="capitalize">
              {name}
            </SoftTypography>
          </SoftTypography>

          <SoftBox
            display="flex"
            alignItems="center"
            mt={{ xs: 2, sm: 0 }}
            ml={{ xs: -1.5, sm: 0 }}
          >
            <SoftBox mr={1}>
              <SoftButton variant="text" color="error">
                <Icon>delete</Icon>&nbsp;delete
              </SoftButton>
            </SoftBox>
            <SoftButton variant="text" color="dark">
              <Icon>edit</Icon>&nbsp;edit
            </SoftButton>
          </SoftBox>
        </SoftBox>
        <SoftBox mb={1} lineHeight={0}>
          <SoftTypography variant="button" fontWeight="medium" textTransform="capitalize">
            Tempat Lahir:&nbsp;&nbsp;&nbsp;
            <SoftTypography variant="button" fontWeight="medium" textTransform="capitalize">
              {tempatLahir}
            </SoftTypography>
          </SoftTypography>
        </SoftBox>
        <SoftBox mb={1} lineHeight={0}>
          <SoftTypography variant="button" fontWeight="medium" textTransform="capitalize">
            Tanggal Lahir:&nbsp;&nbsp;&nbsp;
            <SoftTypography variant="button" fontWeight="medium" textTransform="capitalize">
              {tglLahir}
            </SoftTypography>
          </SoftTypography>
        </SoftBox>
        {/* <SoftTypography variant="caption" color="text">
          VAT Number:&nbsp;&nbsp;&nbsp;
          <SoftTypography variant="caption" fontWeight="medium">
            {vat}
          </SoftTypography>
        </SoftTypography> */}
      </SoftBox>
    </SoftBox>
  );
}

// Setting default values for the props of Bill
Tagihan.defaultProps = {
  noGutter: false,
};

// Typechecking props for the Bill
Tagihan.propTypes = {
  name: PropTypes.string.isRequired,
  tempatLahir: PropTypes.string.isRequired,
  tglLahir: PropTypes.string.isRequired,
  //   vat: PropTypes.string.isRequired,
  noGutter: PropTypes.bool,
};

export default Tagihan;
