import React from "react";
import "./Css/Guidesection.css";

const Guidesection = ({ icon, steps, headertext, picks }) => {
  return (
    <section className="contact_guide_wrapper">
      <div className="icon_holder">{icon}</div>

      <div className="texts">
        <h4>{steps}</h4>
        <h5>{headertext}</h5>
        <p>{picks}</p>
      </div>
    </section>
  );
};

export default Guidesection;
