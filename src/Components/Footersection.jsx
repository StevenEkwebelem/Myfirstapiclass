import React from "react";
import { IoArrowForward } from "react-icons/io5";
import "./Css/Footersection.css";
import Footer from "./Footer";

const Footersection = () => {
  return (
    <section className="footer_wrapper">
      <article className="main_footer_holder">
        <article className="holder">
          <form className="site_details">
            <div className="Details">
              <div className="logo">
                <img
                  src="https://boblogisticsworldwide.com/cdn/shop/files/Boblogostics.png?v=1787283099&width=320"
                  alt=""
                />
              </div>
              <p>
                Bob Logistics Worldwide brings your love closer. Send flowers,
                cakes, and heartfelt gifts to the people who matter — anywhere
                in the world. Pay in Naira, know your delivery date before
                checkout, and track every step to their door.
              </p>
            </div>
          </form>

          <form className="Drtails_two">
            <article className="form_area_container">
              <h1>Never miss a moment</h1>
              <p>
                Join our list for gift ideas, new arrivals, and special offers.
              </p>

              <div className="Email_section">
                <input type="email" placeholder="Email" />
                <button className="btn_arrow">
                  <IoArrowForward />
                </button>
              </div>
            </article>
          </form>
        </article>

        <div>
          <Footer />
        </div>
      </article>
    </section>
  );
};

export default Footersection;
