import React from "react";
import "./Css/Button.css";

const Button = ({ btntext, style }) => {
  return (
    <button className="btn" style={style}>
      {btntext}
    </button>
  );
};

export default Button;
