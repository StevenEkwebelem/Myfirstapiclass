import React from "react";

import Landingpage from "../src/Landingpage/Landingpage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Topheader from "./Components/Topheader";
import Signin from "./Auth/Signin";

const App = () => {
  return (
    <BrowserRouter>
      {/* <Topheader /> */}
      {/* <Header /> */}
      <Signin />
      <Routes>{/* <Route path="/" element={<Landingpage />} /> */}</Routes>
    </BrowserRouter>
  );
};

export default App;
