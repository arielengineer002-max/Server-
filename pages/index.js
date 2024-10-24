import React from "react";
import Navbar from "../components/_App/Navbar";
import Banner from "../components/HomeThree/Banner";
import BusinessArea from "../components/HomeThree/BusinessArea";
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

export async function getServerSideProps({ query }) {
  const page = query.page ? query.page : "1";
  const keyword = query.keyword;

  const payload = {
    params: {
      page,
      limit: 6,
      keyword,
    },
  };
  // const url = `${baseUrl}/api/v1/listings`;
  // const response = await axios.get(url, payload);

  return {
    props: {
      listings: [],
      totalPages: 5,
    },
  };
}

export default Index;
