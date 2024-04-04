import React from "react";
import "../../landing page/index.css";
import HeroSection from "../HeroSection";
import Card from "../Card";
import Footer from "../footer/footer";
import NavbarComponent from "../NavbarComponent";
import Roadmap from "../roadmap/roadmap";
import PageLayout from "examples/LayoutContainers/PageLayout";

class Home extends React.Component {
  render() {
    return (
      <PageLayout>
        <NavbarComponent />
        <HeroSection />
        {/* <Roadmap /> */}

        <Footer />
      </PageLayout>
    );
  }
}

export default Home;
