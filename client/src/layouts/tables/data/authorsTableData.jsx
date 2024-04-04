/* eslint-disable react/prop-types */
// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftAvatar from "components/SoftAvatar";
import SoftBadge from "components/SoftBadge";

function Wali({ name, nohp }) {
  return (
    <SoftBox display="flex" alignItems="center" px={1} py={0.5}>
      <SoftBox display="flex" flexDirection="column">
        <SoftTypography variant="button" fontWeight="medium">
          {name}
        </SoftTypography>
        <SoftTypography variant="subtitle" color="secondary">
          {nohp}
        </SoftTypography>
      </SoftBox>
    </SoftBox>
  );
}

function Calonsiswa({ name }) {
  return (
    <SoftBox display="flex" alignItems="center" px={1} py={0.5}>
      <SoftBox display="flex" flexDirection="column">
        <SoftTypography variant="button" fontWeight="medium">
          {name}
        </SoftTypography>
      </SoftBox>
    </SoftBox>
  );
}

const walisTableData = {
  columns: [
    // { name: "function", align: "left" },
    { name: "Nama Siswa", align: "left" },
    { name: "Wali Murid", align: "center" },
    { name: "Tanggal Daftar", align: "center" },
    { name: "status", align: "center" },
    { name: "action", align: "center" },
  ],

  rows: [
    {
      "Nama Siswa": <Calonsiswa name="John Michael" />,
      status: (
        <SoftBadge variant="gradient" badgeContent="lulus" color="success" size="xs" container />
      ),
      "Wali Murid": <Wali name="Bustomi" nohp="08123415125" />,
      "Tanggal Daftar": (
        <SoftTypography variant="caption" color="secondary" fontWeight="medium">
          23/04/23
        </SoftTypography>
      ),
      action: (
        <SoftTypography
          component="a"
          href="#"
          variant="caption"
          color="secondary"
          fontWeight="medium"
        >
          Edit
        </SoftTypography>
      ),
    },
    {
      "Wali Murid": <Wali name="Bustomi" nohp="08123415125" />,
      "Nama Siswa": <Calonsiswa name="John Michael" />,
      status: (
        <SoftBadge
          variant="gradient"
          badgeContent="Menunggu Verifikasi"
          color="info"
          size="xs"
          container
        />
      ),
      "Tanggal Daftar": (
        <SoftTypography variant="caption" color="secondary" fontWeight="medium">
          23/04/23
        </SoftTypography>
      ),
      action: (
        <SoftTypography
          component="a"
          href="#"
          variant="caption"
          color="secondary"
          fontWeight="medium"
        >
          Edit
        </SoftTypography>
      ),
    },
    {
      "Wali Murid": <Wali name="Bustomi" nohp="08123415125" />,
      "Nama Siswa": <Calonsiswa name="John Michael" />,
      status: (
        <SoftBadge
          variant="gradient"
          badgeContent="Belum bayar"
          color="secondary"
          size="xs"
          container
        />
      ),
      "Tanggal Daftar": (
        <SoftTypography variant="caption" color="secondary" fontWeight="medium">
          23/04/23
        </SoftTypography>
      ),
      action: (
        <SoftTypography
          component="a"
          href="#"
          variant="caption"
          color="secondary"
          fontWeight="medium"
        >
          Edit
        </SoftTypography>
      ),
    },
    {
      "Wali Murid": <Wali name="Bustomi" nohp="08123415125" />,
      "Nama Siswa": <Calonsiswa name="John Michael" />,
      status: (
        <SoftBadge
          variant="gradient"
          badgeContent="Tidak lulus"
          color="warning"
          size="xs"
          container
        />
      ),
      "Tanggal Daftar": (
        <SoftTypography variant="caption" color="secondary" fontWeight="medium">
          23/04/23
        </SoftTypography>
      ),
      action: (
        <SoftTypography
          component="a"
          href="#"
          variant="caption"
          color="secondary"
          fontWeight="medium"
        >
          Edit
        </SoftTypography>
      ),
    },
    {
      "Wali Murid": <Wali name="Bustomi" nohp="08123415125" />,
      "Nama Siswa": <Calonsiswa name="John Michael" />,
      status: (
        <SoftBadge variant="gradient" badgeContent="Lulus" color="success" size="xs" container />
      ),
      "Tanggal Daftar": (
        <SoftTypography variant="caption" color="secondary" fontWeight="medium">
          23/04/23
        </SoftTypography>
      ),
      action: (
        <SoftTypography
          component="a"
          href="#"
          variant="caption"
          color="secondary"
          fontWeight="medium"
        >
          Edit
        </SoftTypography>
      ),
    },
  ],
};

export default walisTableData;
