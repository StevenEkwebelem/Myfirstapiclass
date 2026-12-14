import React from "react";
import "./Css/Card.css";
import { FiTrash } from "react-icons/fi";
// import { VscHeart } from "react-icons/vsc";
import { HiHeart } from "react-icons/hi";

const Card = (pass) => {
  return (
    <section className="card_wrapper" key={pass.id}>
      <div className="imge_holder">
        <div className="heart_icon">
          <HiHeart />
        </div>
        <img src={pass.image} alt={pass.title} />
      </div>

      <article className="text_holder">
        <article className="title">
          <p>{pass.title}</p>
        </article>

        <article className="price">
          <p>₦{pass.price}</p>

          <div className="trash_icon">
            <FiTrash />
          </div>
        </article>
      </article>
    </section>
  );
};

export default Card;
