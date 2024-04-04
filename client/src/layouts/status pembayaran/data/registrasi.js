import PropTypes from "prop-types";

// @mui material components
import Icon from "@mui/material/Icon";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftButton from "components/SoftButton";
import ItemData from "components/itemdata/itemdata";

function Registrasi({ name, uraian, jumlah, status }) {
  return (
    <SoftBox width="100%" display="flex" flexDirection="column">
      <SoftBox
        display="flex"
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        flexDirection={{ xs: "column", sm: "row" }}
        mb={2}
      ></SoftBox>
      <SoftBox mb={1} lineHeight={0} display="flex" flexDirection="column">
        <SoftTypography variant="button" fontWeight="medium" textTransform="capitalize">
          <ItemData itemLabel="Nama" itemValue="John Michael" />
        </SoftTypography>
      </SoftBox>
      <SoftBox mb={1} lineHeight={0}>
        <SoftTypography variant="button" fontWeight="medium" textTransform="capitalize">
          <SoftTypography variant="button" fontWeight="medium" textTransform="capitalize">
            <ItemData itemLabel="Uraian" itemValue="Registrasi" />
          </SoftTypography>
        </SoftTypography>
      </SoftBox>
      <SoftBox mb={1} lineHeight={0}>
        <SoftTypography variant="button" fontWeight="medium" textTransform="capitalize">
          Jumlah&nbsp; :&nbsp;&nbsp;&nbsp;
          <SoftTypography variant="button" fontWeight="medium" textTransform="capitalize">
            {jumlah}
          </SoftTypography>
        </SoftTypography>
      </SoftBox>
      <SoftBox mb={1} lineHeight={0}>
        <SoftTypography variant="button" fontWeight="medium" textTransform="capitalize">
          Status&nbsp;&nbsp; :&nbsp;&nbsp;&nbsp;
          <SoftTypography variant="button" fontWeight="medium" textTransform="capitalize">
            {status}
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
  );
}

// Setting default values for the props of Bill
Registrasi.defaultProps = {
  noGutter: false,
};

// Typechecking props for the Bill
Registrasi.propTypes = {
  name: PropTypes.string.isRequired,
  uraian: PropTypes.string.isRequired,
  jumlah: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
  //   vat: PropTypes.string.isRequired,
  noGutter: PropTypes.bool,
};

export default Registrasi;
