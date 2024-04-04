import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import NavbarComponent from "./NavbarComponent";
import Home from "./home/home";
import Services from "./services/service";
import Product from "./products/product";
import SignUp from "../authentication/sign-up/index";
import SignIn from "../authentication/sign-in/index";

function LandingPage() {
  return (
    <Router>
      <Routes>
        {/* Main Routes with Navbar */}
        <Route
          path="*"
          element={
            <>
              <NavbarComponent />
              <Routes>
                <Route index element={<Home />} />
                <Route path="services" element={<Services />} />
                <Route path="products" element={<Product />} />
                <Route path="sign-up" element={<SignUp />} />
              </Routes>
            </>
          }
        />
      </Routes>
    </Router>
  );
}

export default LandingPage;
