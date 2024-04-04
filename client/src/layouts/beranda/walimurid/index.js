// @mui material components
import Card from "@mui/material/Card";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

// Soft UI Dashboard React examples
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";

import SoftButton from "components/SoftButton";

function BerandaWali() {
  return (
    <DashboardLayout>
      <DashboardNavbar />
      <Card>
        <SoftBox
          display="flex"
          flexDirection="column"
          alignItems="center"
          p={3}
          sx={{ alignItems: "flex-start" }}
        >
          <SoftTypography variant="h6">Tata Cara Pendaftaran</SoftTypography>
          <SoftBox display="flex" alignItems="flex-start">
            <SoftBox
              display="flex"
              alignItems="center"
              justifyContent="center"
              borderRadius="50%"
              width={30}
              height={30}
              bgcolor="primary.main"
              color="white"
              mr={2}
              mt={1}
            >
              1
            </SoftBox>
            <SoftTypography variant="h6">Buka menu pendaftaran</SoftTypography>
          </SoftBox>
          <SoftBox display="flex" alignItems="flex-start">
            <SoftBox
              display="flex"
              alignItems="center"
              justifyContent="center"
              borderRadius="50%"
              width={30}
              height={30}
              bgcolor="primary.main"
              color="white"
              mr={2}
              mt={1}
            >
              2
            </SoftBox>
            <SoftTypography variant="body1">Pilih ikon tambah</SoftTypography>
          </SoftBox>
          <SoftBox display="flex" alignItems="flex-start">
            <SoftBox
              display="flex"
              alignItems="center"
              justifyContent="center"
              borderRadius="50%"
              width={30}
              height={30}
              bgcolor="primary.main"
              color="white"
              mr={2}
              mt={1}
            >
              3
            </SoftBox>
            <SoftTypography variant="body1">
              Isi biodata anak sesuai dengan data yang ada
            </SoftTypography>
          </SoftBox>
        </SoftBox>
        <SoftBox
          sx={{
            "& .MuiTableRow-root:not(:last-child)": {
              "& td": {
                borderBottom: ({ borders: { borderWidth, borderColor } }) =>
                  `${borderWidth[1]} solid ${borderColor}`,
              },
            },
          }}
        ></SoftBox>
      </Card>
    </DashboardLayout>
  );
}

export default BerandaWali;
