import React from "react";
// import Header from "../Components/Header";
import Hero from "../Components/Hero";
import Section from "../Components/Section";
import Api from "../Components/Api";
import Securesection from "../Components/Securesection";
import Sectioncard from "../Components/Sectioncard";
import Footersection from "../Components/Footersection";

const Landingpage = () => {
  return (
    <div>
      <Hero />
      <Section />
      <Api />
      <Securesection />
      <Sectioncard />
      <Footersection />
    </div>
  );
};

export default Landingpage;
