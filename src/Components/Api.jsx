import React, { useState, useEffect } from "react";
import Card from "./Card";

const Api = () => {
  const [allproducts, setallproducts] = useState([]);

  const Url = "https://fakestoreapi.com/products";

  const getData = async () => {
    const res = await fetch(Url, {
      method: "GET",
    });

    const Data = await res.json();
    setallproducts(Data);
  };

  console.log(allproducts);

  useEffect(() => {
    getData();
  }, []);

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
        width: "100%",
        height: "maxcontent",
        justifyContent: "center",
        background: "white",
      }}
    >
      {allproducts.map((item) => (
        <Card
          item={item.id}
          image={item.image}
          title={item.title}
          price={item.price}
        />
      ))}
    </div>
  );
};

export default Api;
