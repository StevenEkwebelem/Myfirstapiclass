import React from "react";
import "./Css/Cartsidebar.css";
import { data } from "react-router-dom";

const Cartsidebardrop = ({
  index,
  indexholder,
  onClick,
  cartegory,
  imgage,
}) => {
  return (
    <section
      className={`cart_wrapper ${index === indexholder ? "Active" : null}`}
      onClick={() => onClick(index)}
    >
      <div className="image_holder">
        <img src={imgage} alt="" />
      </div>
      <p>{cartegory}</p>
    </section>
  );
};

export default Cartsidebardrop;
