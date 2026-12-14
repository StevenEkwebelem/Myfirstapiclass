import React, { useEffect, useState } from "react";

import "./Css/Hero.css";

const Hero = () => {
  const [image, setimages] = useState([
    "https://boblogisticsworldwide.com/cdn/shop/files/BOB1.png?v=1787284040&width=1600",
    "https://boblogisticsworldwide.com/cdn/shop/files/BOB_2.png?v=1787284040&width=1600",
    "https://boblogisticsworldwide.com/cdn/shop/files/BOB_3.png?v=1787284040&width=1600",
  ]);

  const [count, setcount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setcount((prevcount) => {
        if (prevcount === image.length - 1) {
          return 0;
        } else {
          return prevcount + 1;
        }
      });
    }, 2000);

    return () => {
      clearInterval(interval);
    };
  }, [image.length, count]);

  return (
    <section className="Hero_wrapper">
      <div className="image_holder">
        <img src={image[count]} />
        <section className="dots_indicator">
          {image.map((_, index) => (
            <div
              className={`dot ${index === count ? "isAtive" : ""}`}
              key={index}
              index={index}
              onClick={count}
            ></div>
          ))}
        </section>
      </div>
    </section>
  );
};

export default Hero;
