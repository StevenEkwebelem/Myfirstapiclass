import React from "react";
import "./Css/Footer.css";
import { FaRegEnvelope } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="fopter_wrapper">
      <article className="footer_holder">
        <div className="footer_text">
          <ul>
            <li>
              <h4>Shop</h4>
              <span></span>
            </li>
            <li>Home</li>
            <li>Catalog</li>
            <li>Track Your Order</li>
          </ul>
        </div>

        <div className="footer_text">
          <ul>
            <li>
              <h4>Information</h4>
            </li>
            <li>About Us</li>
            <li>Contact</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer_text">
          <ul>
            <li>
              <h4>Get in touch</h4>
            </li>

            <li className="li">
              <span>
                <FaRegEnvelope />
              </span>
              Boblogisticsworldwide@gmail.com
            </li>
            <li>+234 808 303 3139</li>
          </ul>
        </div>
      </article>

      <article className="footer_bottom">
        <p>© 2026 BOB LOGISTICS WORLDWIDE . All rights reserved.</p>
      </article>
    </footer>
  );
};

export default Footer;
