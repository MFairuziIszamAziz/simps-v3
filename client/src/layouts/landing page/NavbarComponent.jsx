import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { LinkButton } from "./ButtonComponent";
import "./Navbar.css";
import SoftBox from "../../components/SoftBox"; // Import SoftBox component
import SoftTypography from "components/SoftTypography";
import SoftButton from "components/SoftButton";

function NavbarComponent() {
  const [click, setClick] = useState(false);
  const [button, setButton] = useState(true);

  const handleClick = () => setClick(!click);
  const closeMobileMenu = () => setClick(false);

  const showButton = () => {
    if (window.innerWidth <= 960) {
      setButton(false);
    } else {
      setButton(true);
    }
  };

  useEffect(() => {
    showButton();
  }, []);

  window.addEventListener("resize", showButton);

  return (
    <SoftBox variant="contained" bgColor="white" borderRadius="sm" shadow="sm">
      <nav className="navbar">
        <div className="navbar-container">
          <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
            SDIT RABBANI {/* < i className='fab fa-typo3'/> */}
          </Link>
          <div className="menu-icon" onClick={handleClick}>
            <i className={click ? "fas fa-times" : "fas fa-bars"}></i>
          </div>
          <ul className={click ? "nav-menu active" : "nav-menu"}>
            <li className="nav-item">
              <Link to="/" className="nav-links" onClick={closeMobileMenu}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/services" className="nav-links" onClick={closeMobileMenu}>
                Services
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/products" className="nav-links" onClick={closeMobileMenu}>
                Products
              </Link>
            </li>
            <li className="nav-item">
              {/* <SoftTypography
                component={Link}
                to="/authentication/sign-up"
                variant="button"
                color="info"
                fontWeight="medium"
                textGradient
              >
                Sign up
              </SoftTypography> */}
            </li>
          </ul>
          <SoftButton component={Link} to="/authentication/sign-up" variant="outlined" color="info">
            SIGN UP
          </SoftButton>
          {/* <SoftButton variant="outlined" color="info">
            <Link to="/authentication/sign-up">SIGN UP</Link>
          </SoftButton> */}
        </div>
      </nav>
    </SoftBox>
  );
}

export default NavbarComponent;
