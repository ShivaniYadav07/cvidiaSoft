import React from "react";
import InnerHeader from "../components/InnerHeader.js";
import Footer from "../components/Footer.js";
import Carousel from "../components/Carousel.js";
import ClientList from "../components/ClientList.js";
import Facts from "../components/Facts.js";
import ServiceList from "../components/ServiceList.js";
import Revenue from "../components/Revenue.js";

const Home = () => {
  return (
    <>
      <InnerHeader />
      <Carousel />
      <main id="main">
        <ServiceList/>
        <ClientList/>
        <Facts/>
        <Revenue/>
      </main>
      <Footer />
    </>
  );
};

export default Home;
