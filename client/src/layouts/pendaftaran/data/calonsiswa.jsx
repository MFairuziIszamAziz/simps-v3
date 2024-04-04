import React, { useState } from "react";
import EditSiswaForm from "../editsiswa/editsiswa"; // Import komponen EditSiswaForm
import SoftTypography from "components/SoftTypography";

function SiswaBaru({ name, tempatLahir, tglLahir, onEditClick }) {
  const handleEditClick = () => {
    if (onEditClick) {
      onEditClick(); // Panggil properti onEditClick saat tombol "Edit" diklik
    }
  };

  return (
    <SoftTypography
      component="a"
      href="#"
      variant="button"
      fontWeight="medium"
      onClick={handleEditClick}
    >
      {(name, tempatLahir, tglLahir)}
    </SoftTypography>
  );
}

const tambahSiswa = {
  columns: [
    { name: "Nama Siswa", align: "center" },
    { name: "Tempat Lahir", align: "center" },
    { name: "Tanggal Lahir", align: "center" },
    { name: "Tanggal Daftar", align: "center" },
    { name: "action", align: "center" },
  ],

  rows: [
    {
      "Nama Siswa": (
        <SiswaBaru
          name="John Michael"
          onEditClick={() => {
            console.log("Edit clicked");
            setShowEditForm(true);
          }}
        />
      ),
      "Tempat Lahir": <SiswaBaru tempatLahir="Yogyakarta" />,
      "Tanggal Lahir": <SiswaBaru tglLahir="20/09/17" />,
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

export default tambahSiswa;
