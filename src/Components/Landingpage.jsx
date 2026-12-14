import React from "react";
import API from "./Api";
import Topheader from "./Topheader";
import Header from "./Header";
import Hero from "./Hero";
import Section from "./Section";
import Securesection from "./Securesection";
import Sectioncard from "./Sectioncard";
import Footersection from "./Footersection";

const Landingpage = () => {
  return (
    <>
      <Topheader />
      <Header />
      <Hero />

      {/* <Section />
      <API />
      <Securesection />
      <Sectioncard />
      <Footersection />  */}
    </>
  );
};

export default Landingpage;
