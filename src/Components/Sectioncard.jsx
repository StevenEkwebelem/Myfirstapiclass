import React from "react";
import "./Css/Sectioncard.css";
import Button from "./Button";
import Bestsalecard from "./Bestsalecard";

const Sectioncard = () => {
  return (
    <section className="section_card_wrapper">
      <article className="best_sellers">
        <div className="text_heder">
          <h1>Best Sellers</h1>
          <Button btntext="View all" />
        </div>
        <div className="holder">
          <Bestsalecard
            imge="https://boblogisticsworldwide.com/cdn/shop/files/IMG-4439.jpg?v=1789227086&width=440"
            info="Mixed pink peonies flower (Standard Delivery)"
            price="₦55,000.00"
            more="Express delivery, date shown at"
          />
          <Bestsalecard
            imge="https://boblogisticsworldwide.com/cdn/shop/files/IMG_3238.jpg?v=1790760358&width=440"
            info="Eternal Light glass Flower Rose Gift with love card( Usa Express Delivery)"
            price="₦70,000.00"
            more="Delivered in 5-7 days."
          />
          <Bestsalecard
            imge="https://boblogisticsworldwide.com/cdn/shop/files/FullSizeRender_455538ac-501f-4011-9627-788f8b12d917.jpg?v=1792073229&width=440"
            info="Eternal Light Flower Rose Gift - Ideal Gift for her LR ( Usa Express )"
            price="₦60,000.00
"
            more="Express delivery, date shown at checkout.
"
          />
          <Bestsalecard
            imge="https://boblogisticsworldwide.com/cdn/shop/files/FullSizeRender_d0e1bbc0-00ba-4697-a0a4-2ee5f9604ab5.jpg?v=1792050168&width=440"
            info="Mixed pink peonies flower (Standard Delivery)"
            price="₦55,000.00"
            more="Express delivery, date shown at"
          />
          <Bestsalecard
            imge="https://boblogisticsworldwide.com/cdn/shop/files/E5390950-5996-475E-A2E0-6707AC8FBF6F.jpg?v=1791670429&width=440"
            info="Mixed pink peonies flower (Standard Delivery)"
            price="₦55,000.00"
            more="Express delivery, date shown at"
          />
          <Bestsalecard
            imge="https://boblogisticsworldwide.com/cdn/shop/files/FullSizeRender_0e96fa7e-b417-4581-94a2-bc2c4f652e18.jpg?v=1788548973&width=440"
            info="Mixed pink peonies flower (Standard Delivery)"
            price="₦55,000.00"
            more="Express delivery, date shown at"
          />
        </div>
      </article>
    </section>
  );
};

export default Sectioncard;
