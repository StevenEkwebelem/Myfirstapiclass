import React, { useEffect, useState } from "react";
import "./Css/Section.css";
import Brandslogo from "./Brandslogo";

const Section = () => {
  const [categories, setcategories] = useState([]);

  const Url = "https://fakestoreapi.com/products/categories";

  const getData = async () => {
    const res = await fetch(Url, {
      method: "GET",
    });

    const Data = await res.json();
    setcategories(Data);
  };

  console.log(categories);

  useEffect(() => {
    getData();
  }, []);

  return (
    <section className="section_wrapper">
      <article className="Section_headeer_text">
        <h2>
          IMPORTANT NOTICE🔔➡️Need Help Placing An Order❓Send Us Sreenshoot Of
          Your Desired Item On Whatsapp➡️NONE OF OUR ITEMS ARE OUT OF
          STOCK➡️THANKS FOR CHOOSING US❤️‍🩹
        </h2>

        <div className="brands_holder">
          {categories.map((items, index) => (
            <Brandslogo
              text={items}
              key={index}
              logo="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1xoOpoOgYPqD50w0s4LuMBmbrdYdmw-T4bV8X17vH1Q&s=10"
            />
          ))}
        </div>
      </article>
    </section>
  );
};

export default Section;
