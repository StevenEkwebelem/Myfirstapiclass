import React from "react";
import "./Css/Cartproduct.css";

const Cartproduct = ({ image, cdetails, cprice, key }) => {
  return (
    <section className="cartproduct_wrapper" key={key}>
      <div className="cart_image">
        <img src={image} />
      </div>
      <div className="other_details">
        <h4 className="details_text">{cdetails}</h4>
        <p className="price">₦{cprice}</p>
      </div>
    </section>
  );
};

export default Cartproduct;
