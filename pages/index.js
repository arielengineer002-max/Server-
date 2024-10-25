import React from "react";
import Navbar from "../components/_App/Navbar";
import Banner from "../components/HomeThree/Banner";
import Blog from "../components/HomeThree/Blog";
import Footer from "../components/_App/Footer";
import LandingPageSteps from "../components/Common/LandingPageSteps";

const Index = ({ user}) => {
  return (
    <>
      <Navbar userRole={user} />

      <Banner />

      <LandingPageSteps />


      <Blog />

      <Footer />
    </>
  );
};

export default Index;
