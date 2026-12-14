import React from "react";
import "./Css/Brandslogo.css";

const Brandslogo = ({ logo, text, pass }) => {
  return (
    <section className="brands_logo" key={pass}>
      <div className="brand_image">
        <img src={logo} />
      </div>
      <h4>{text}</h4>
    </section>
  );
};

export default Brandslogo;
