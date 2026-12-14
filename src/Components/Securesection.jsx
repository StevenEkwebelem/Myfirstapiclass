import React from "react";
import "./Css/Securesection.css";
import { TbCurrencyNaira } from "react-icons/tb";
import { IoLocationOutline } from "react-icons/io5";
import { FaRegCalendarCheck } from "react-icons/fa";
import { FaRegComment } from "react-icons/fa";
import Guidesection from "./Guidesection";
import { CiGift } from "react-icons/ci";

const Securesection = () => {
  return (
    <section className="secure_section_wrapper">
      <article className="top_text">
        <ul>
          <li>
            <span>
              <TbCurrencyNaira />
            </span>
            Pay securely in Naira
          </li>
          <li>
            <span>
              <IoLocationOutline />
            </span>
            Real-time tracking
          </li>
          <li>
            <span>
              <FaRegCalendarCheck />
            </span>
            Delivery date before checkout
          </li>
          <li>
            <span>
              <FaRegComment />
            </span>
            Support on WhatsApp
          </li>
        </ul>
      </article>

      <article className="guide_section_holder ">
        <div className="header">
          <h1>How It Works</h1>
        </div>
        <div className="guides">
          <Guidesection
            icon={<CiGift />}
            steps="Step 1"
            headertext="Choose the gift and destination"
            picks="Pick a gift and tell us where it is going"
          />

          <Guidesection
            icon={<CiGift />}
            steps="Step 1"
            headertext="Choose the gift and destination"
            picks="Pick a gift and tell us where it is going"
          />

          <Guidesection
            icon={<CiGift />}
            steps="Step 1"
            headertext="Choose the gift and destination"
            picks="Pick a gift and tell us where it is going"
          />
        </div>
      </article>
    </section>
  );
};

export default Securesection;
