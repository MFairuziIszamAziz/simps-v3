// TambahSiswaForm.js
import React, { useState } from "react";
import SoftBox from "components/SoftBox";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";
import SoftTypography from "components/SoftTypography";
import Axios from "axios";

const TambahSiswaForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    nama: "",
    gender: "",
    bday: "",
    keterangan: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios.post("http://localhost:5000/siswa", formData);
      console.log(response.data);
      onSubmit(); // Panggil fungsi onSubmit setelah berhasil dikirim
    } catch (error) {
      console.error("Error submitting form:", error.response.data);
      // Tampilkan pesan kesalahan kepada pengguna
    }
  };

  const formStyle = {
    // Gaya untuk form
    position: "fixed", // Changed to fixed
    top: "50%", // Center vertically
    left: "50%", // Center horizontally
    transform: "translate(-50%, -50%)", // Center the form
    width: "400px", // Lebar form
    height: "500px",
    padding: "20px",
    zIndex: 1000,
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
  };

  const overlayStyle = {
    // Gaya untuk overlay
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Transparan
    zIndex: 999, // Pastikan lebih tinggi dari z-index elemen lain
  };

  const buttonStyle = {
    marginTop: "20px", // Jarak antara tombol dan input
    display: "flex",
    justifyContent: "space-between",
  };

  return (
    <SoftBox>
      <div style={overlayStyle}></div> {/* Gunakan inline style */}
      <SoftBox position="relative">
        <form style={formStyle} onSubmit={onSubmit}>
          <SoftBox mb={2}>
            <SoftBox mb={1} ml={0.5}>
              <SoftTypography component="label" variant="caption" fontWeight="bold">
                Nama Siswa
              </SoftTypography>
            </SoftBox>
            <SoftInput
              type="text"
              placeholder="Nama Siswa"
              name="nama"
              value={formData.nama}
              onChange={handleChange}
            />
          </SoftBox>
          <SoftBox mb={2}>
            <SoftBox mb={1} ml={0.5}>
              <SoftTypography component="label" variant="caption" fontWeight="bold">
                Jenis Kelamin
              </SoftTypography>
            </SoftBox>
            <SoftInput
              type="text"
              placeholder="Jenis Kelamin"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            />
          </SoftBox>
          <SoftBox mb={2}>
            <SoftBox mb={1} ml={0.5}>
              <SoftTypography component="label" variant="caption" fontWeight="bold">
                Tanggal Lahir
              </SoftTypography>
            </SoftBox>
            <SoftInput
              type="text"
              placeholder="Tanggal Lahir"
              name="bday"
              value={formData.bday}
              onChange={handleChange}
            />
          </SoftBox>
          <SoftBox mb={2}>
            <SoftBox mb={1} ml={0.5}>
              <SoftTypography component="label" variant="caption" fontWeight="bold">
                Apalah gitukan
              </SoftTypography>
            </SoftBox>
            <SoftInput
              type="text"
              placeholder="Apalah"
              name="keterangan"
              value={formData.keterangan}
              onChange={handleChange}
            />
          </SoftBox>
          <SoftBox display="flex" justifyContent="space-between" style={buttonStyle}>
            <SoftButton variant="contained" color="info" type="submit">
              Simpan
            </SoftButton>
            <SoftButton variant="outlined" color="info" onClick={onCancel}>
              Batal
            </SoftButton>
          </SoftBox>
        </form>
      </SoftBox>
    </SoftBox>
  );
};

export default TambahSiswaForm;
