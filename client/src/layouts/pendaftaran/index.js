import React, { useState } from "react";
// @mui material components
import Card from "@mui/material/Card";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

// Soft UI Dashboard React examples
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import Table from "examples/Tables/Table";

// Data
// import walisTableData from "layouts/tables/data/authorsTableData";
import tambahSiswa from "./data/calonsiswa";
import SoftButton from "components/SoftButton";
import TambahSiswaForm from "./tambahsiswa/tambahsiswa";

import Axios from "axios";

function Pendaftaran() {
  const { columns, rows } = tambahSiswa;
  const [showForm, setShowForm] = useState(false);

  const handleTambahClick = () => {
    setShowForm(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios.post("http://localhost:5000/siswa", {
        username,
        nohp,
        password,
      });
      console.log(response.data);
      toast.success("Pendaftaran berhasil! Silakan masuk ke akun Anda.");
      // Lakukan tindakan lain seperti mengarahkan pengguna ke halaman masuk
    } catch (error) {
      console.error("Error signing up:", error.response.data);
      toast.error("Gagal mendaftar. Silakan coba lagi.");
      // Tampilkan pesan kesalahan kepada pengguna
    }
    // Setelah data disimpan, atur setShowForm(false) untuk menyembunyikan formulir
  };

  const handleFormCancel = () => {
    setShowForm(false);
  };
  return (
    <DashboardLayout>
      <DashboardNavbar />
      <SoftBox py={3}>
        <SoftBox mb={3}>
          <Card>
            <SoftBox
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              p={3}
              sx={{ flexDirection: "row", alignItems: "center" }}
            >
              <SoftTypography variant="h6">Siswa Terdaftar</SoftTypography>
              <SoftButton
                display="flex"
                variant="contained"
                color="info"
                onClick={handleTambahClick}
              >
                Tambah
              </SoftButton>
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
            >
              <Table columns={columns} rows={rows} />
            </SoftBox>
          </Card>
          {showForm && (
            <Card>
              <SoftBox p={3}>
                <TambahSiswaForm onSubmit={handleFormSubmit} onCancel={handleFormCancel} />
              </SoftBox>
            </Card>
          )}
        </SoftBox>
      </SoftBox>
      <Footer />
    </DashboardLayout>
  );
}

export default Pendaftaran;
