import React from "react";
import { useState, useEffect } from "react";
import SoftBox from "components/SoftBox";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";

import Axios from "axios";

function editSiswa() {
  const [name, setName] = useState("");
  const [bday, setBday] = useState("");
  const [gender, setGender] = useState("");

  const handleEdit = async (e) => {
    e.preventDefault(); // Mencegah perilaku default dari event submit form

    try {
      const response = await Axios.post("http://localhost:5000/authentication/siswa", {
        name,
        bday,
        gender,
      });
      console.log(response.data);
      toast.success("Pendaftaran berhasil!");
      // Lakukan tindakan lain seperti mengarahkan pengguna ke halaman masuk
    } catch (error) {
      console.error("Error signing up:", error.response.data);
      toast.error("Gagal mendaftar. Silakan coba lagi.");
      // Tampilkan pesan kesalahan kepada pengguna
    }
  };

  const EditSiswaForm = ({ onSubmit, onCancel }) => {
    const formStyle = {
      position: "fixed",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      zIndex: 1000,
      width: "400px",
      height: "300px",
      padding: "20px",
      backgroundColor: "white",
      borderRadius: "8px",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    };

    const buttonStyle = {
      marginTop: "20px", // Jarak antara tombol dan input
      display: "flex",
      justifyContent: "space-between",
    };

    return (
      <form style={formStyle} onSubmit={onSubmit}>
        <SoftBox mb={2}>
          <SoftInput
            type="text"
            placeholder="Nama Siswa"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </SoftBox>
        <SoftBox mb={2}>
          <SoftInput
            type="text"
            placeholder="Tanggal Lahir"
            value={bday}
            onChange={(e) => setBday(e.target.value)}
          />
        </SoftBox>
        <SoftBox mb={2}>
          <SoftInput
            type="text"
            placeholder="Jenis Kelamin"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          />
        </SoftBox>
        <SoftBox style={buttonStyle}>
          <SoftButton type="button" onClick={onCancel}>
            Batal
          </SoftButton>
          <SoftButton type="submit">Simpan</SoftButton>
        </SoftBox>
      </form>
    );
  };
}

export default editSiswa;
