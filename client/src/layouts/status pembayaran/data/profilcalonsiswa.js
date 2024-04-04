import Card from "@mui/material/Card";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

// Ssiswa baru page components
// import SiswaBaru from "layouts/pendaftaran/data/calonsiswa";
import Tagihan from "./tagihan";

function ProfilSiswa() {
  return (
    <Card id="delete-account">
      <SoftBox pt={3} px={2}>
        <SoftTypography variant="h6" fontWeight="medium">
          Profil Siswa
        </SoftTypography>
      </SoftBox>
      <SoftBox pt={1} pb={2} px={2}>
        <SoftBox component="ul" display="flex" flexDirection="column" p={0} m={0}>
          <Tagihan name="John Michael" tempatLahir="Yogyakarata" tglLahir="20/09/17" />
          {/* <SiswaBaru
            name="lucas harper"
            company="stone tech zone"
            email="lucas@stone-tech.com"
            vat="FRB1235476"
          />
          <SiswaBaru
            name="ethan james"
            company="fiber notion"
            email="ethan@fiber.com"
            vat="FRB1235476"
            noGutter
          /> */}
        </SoftBox>
      </SoftBox>
    </Card>
  );
}

export default ProfilSiswa;
