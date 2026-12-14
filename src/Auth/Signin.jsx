// import React, { use } from "react";
// import { useState } from "react";
import { IoIosArrowRoundForward } from "react-icons/io";
import { useForm } from "react-hook-form";
// import * as yup from "yup";
// import { yupResolver } from "@hookform/Resolve/yup";

import "./Signin.css";

const Signin = () => {
  // const [email, setemail] = useState("");
  // const [error, setError] = useState("");

  const handlesubmit = (e) => {
    e.preventDefault();
    console.log(`user typed:`, email);

    if (email.trim() === "" || null) {
      setError("please an email is required");
    } else if (!email.includes("@")) {
      setError("Enter a vailed email address");
    } else {
      setError("");
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(`user submitted mail:`, data.email);
  };

  return (
    <section className="form_wrapper">
      <h2 className="h2_header">BOB LOGISTICS WORLDWIDE</h2>
      <article className="form_container">
        <div className="main_form_container">
          <h2 className="sign_in">Sign in</h2>
          <p className="p">Sign in or create an account</p>
          <button type="button" className="shop_btn">
            Continue with Shop
          </button>

          <div className="divider">
            <span>or</span>
          </div>

          <form className="Email_form" onSubmit={handleSubmit(onSubmit)}>
            <div className="form_group">
              <input
                type="text"
                placeholder="Email"
                className={`email_input ${error.mail ? "Errorborder" : ""}`}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /\S+@\S+\.\S+/,
                    message: "Enter a valid email address",
                  },
                })}
                // value={email}
                // onChange={(e) => setemail(e.target.value)}
              />
              <button type="submit" className="arrow">
                <IoIosArrowRoundForward size={30} />
              </button>
            </div>
            {error.email && (
              <p className="Error_message">{errors.email.message}</p>
            )}

            <label className="checkbox_row">
              {...register("emails")}
              <input type="checkbox" className="check_box" />
              <span>Email me with news and offers</span>
            </label>

            <p className="terms-text">
              By continuing, you agree to our
              <a href="#">Terms and Conditions.</a>
            </p>
          </form>
        </div>
      </article>
      <p className="privacy">
        <span>Privacy policy</span>
      </p>
    </section>
  );
};

export default Signin;
