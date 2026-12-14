import React from "react";
import "./Css/Bestsalecard.css";
import Button from "./Button";

const Bestsalecard = ({ toptext, imge, info, price, more, ckeck }) => {
  return (
    <form className="best_sale_card_wrapper">
      <article className="image_holder">
        {/* <div className="holder">
          <p>{toptext}nvufutcr</p>
        </div> */}
        <img src={imge} />
      </article>
      <article className="info_details">
        <div className="">
          <h5>{info}</h5>
          <h4>{price}</h4>
          <p>{more}</p>
        </div>
        <div className="btn_holder">
          <Button
            btntext="Add to cart"
            style={{ padding: "9px", width: "50%" }}
          />
          <Button
            btntext=" Buy now "
            style={{
              padding: "9px",
              width: "50%",
              background: "red",
              color: "white",
              borderredius: "0px",
              fontweight: "1000",
            }}
          />
        </div>
      </article>
    </form>
  );
};

export default Bestsalecard;
