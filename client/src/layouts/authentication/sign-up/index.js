/**
=========================================================
* Soft UI Dashboard React - v4.0.1
=========================================================

* Product Page: https://www.creative-tim.com/product/soft-ui-dashboard-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

import { useState } from "react";

// react-router-dom components
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// @mui material components
import Card from "@mui/material/Card";
import Checkbox from "@mui/material/Checkbox";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";

// Authentication layout components
import BasicLayout from "layouts/authentication/components/BasicLayout";
import Socials from "layouts/authentication/components/Socials";
import Separator from "layouts/authentication/components/Separator";

// Images
import curved6 from "assets/images/curved-images/curved14.jpg";

//backend
import Axios from "axios";

function SignUp() {
  const [username, setUsername] = useState("");
  const [nohp, setNohp] = useState("");
  const [password, setPassword] = useState("");
  // const [passwordError, setPasswordError] = useState("");

  const handleSignUp = async (e) => {
    e.preventDefault(); // Mencegah perilaku default dari event submit form

    try {
      const response = await Axios.post("http://localhost:5000/authentication/sign-up", {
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
  };

  return (
    <BasicLayout
      title="Welcome!"
      description="Use these awesome forms to login or create new account in your project for free."
      image={curved6}
    >
      <Card>
        <form onSubmit={handleSignUp}>
          <SoftBox p={3} mb={1} textAlign="center">
            <SoftTypography variant="h5" fontWeight="medium">
              Silahkan daftar disini
            </SoftTypography>
          </SoftBox>
          {/* <SoftBox mb={2}><Socials /></SoftBox> */}
          {/* <Separator /> */}
          <SoftBox pt={2} pb={3} px={3}>
            <SoftBox>
              <SoftBox mb={2}>
                <SoftInput
                  type="username"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </SoftBox>
              <SoftBox mb={2}>
                <SoftInput
                  type="nohp"
                  placeholder="No Handphone/WhatsApp"
                  value={nohp}
                  onChange={(e) => setNohp(e.target.value)}
                />
              </SoftBox>
              <SoftBox mb={2}>
                <SoftInput
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </SoftBox>
              {/* <SoftBox mb={2}>
              <SoftInput
                type="password"
                placeholder="Konfirmasi Password"
                value={confirmPassword}
                // onChange={(e) => setConfirmPassword(e.target.value)}
              />
              {passwordError && (
                <SoftTypography variant="caption" color="error">
                  {passwordError}
                </SoftTypography>
              )}
            </SoftBox> */}
              <SoftBox mt={4} mb={1}>
                <SoftButton variant="gradient" type="submit" color="dark" fullWidth>
                  daftar
                </SoftButton>
              </SoftBox>
              <SoftBox mt={3} textAlign="center">
                <SoftTypography variant="button" color="text" fontWeight="regular">
                  Sudah punya akun?&nbsp;
                  <SoftTypography
                    component={Link}
                    to="/authentication/sign-in"
                    variant="button"
                    color="dark"
                    fontWeight="bold"
                    textGradient
                  >
                    Sign in
                  </SoftTypography>
                </SoftTypography>
              </SoftBox>
            </SoftBox>
          </SoftBox>
        </form>
      </Card>
    </BasicLayout>
  );
}

function name(params) {}

export default SignUp;
