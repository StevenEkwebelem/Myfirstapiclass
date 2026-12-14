import React, { useEffect, useState } from "react";
import "./Css/Header.css";
import { AiOutlineMenu } from "react-icons/ai";
import { IoIosSearch } from "react-icons/io";
import { MdKeyboardArrowDown } from "react-icons/md";
import { IoBagOutline } from "react-icons/io5";
import { RiCloseLargeFill } from "react-icons/ri";
import { CiUser } from "react-icons/ci";
// import Headerdropmenu from "./Cartsidebardrop";
import Cartsidebardrop from "./Cartsidebardrop";
import Cartproduct from "./Cartproduct";

const logoimg =
  "https://boblogisticsworldwide.com/cdn/shop/files/Boblogostics_6f0b981d-2742-47ad-a242-a0c25d0df5f2.png?v=1787283154&width=135";

const Header = () => {
  const [toggle, settoggle] = useState(false);

  const showheader = () => {
    settoggle(!toggle);
  };

  const [cartegories, setCartegories] = useState([]);
  const [product, setProduct] = useState([]);
  console.log("this is the product: ", product);
  const [indexholder, setIndexholder] = useState(0);

  const changeindex = (index) => {
    setIndexholder(index);
  };

  async function getData() {
    try {
      const response = await fetch(
        "https://fakestoreapi.com/products/categories",
      );
      if (!response.ok) {
        throw new Error(`failed to fetch data: ${response.status}`);
      }

      const data = await response.json();
      setCartegories(data);
      console.log(data);
    } catch (error) {
      console.log(error.message);
    }
  }

  async function getproductcart() {
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      if (!res.ok) {
        throw new Error(`failed to fetch cartproduct: ${res.status}`);
      }

      const getpcart = await res.json();
      setProduct(getpcart);
      console.log(getpcart);
    } catch (error) {
      console.log(error.message);
    }
  }

  useEffect(() => {
    getData();
    getproductcart();
  }, []);

  return (
    <header className="Header_wrapper">
      <article className="main_header_content_holder">
        <nav className="nav_left">
          <div className="menu_burger">
            {toggle ? (
              <RiCloseLargeFill onClick={showheader} />
            ) : (
              <AiOutlineMenu onClick={showheader} />
            )}
          </div>

          <div className="logo">
            <img src={logoimg} alt="logistics_logo" />
          </div>
        </nav>

        <search className="search_holder">
          <input type="search" placeholder="search" />
          <div className="search_icon">
            <IoIosSearch />
          </div>
        </search>

        <nav className="nav_right">
          <div className="states">
            <p>
              <img
                src="https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Flag_of_the_United_States.png/1920px-Flag_of_the_United_States.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20250404014957"
                alt="flag"
              />{" "}
              Sending to:<strong> United States</strong>
            </p>
            <span className="arrow_icon">
              <MdKeyboardArrowDown />
            </span>
          </div>

          <div className="states_two">
            <p>
              <img
                src="https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Flag_of_the_United_States.png/1920px-Flag_of_the_United_States.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20250404014957"
                alt="flag"
              />{" "}
              <strong className="bolde_text"> Us</strong>
            </p>
            <span className="arrow_icon">
              <MdKeyboardArrowDown />
            </span>
          </div>

          <div className="icons_holder">
            <span className="user_icon">
              <CiUser onClick={showheader} />
            </span>

            <span className="bag_icon">
              <IoBagOutline />
            </span>
          </div>
        </nav>
      </article>
      {toggle ? (
        <article className="toggle_Drop_down">
          <h2>All Categories</h2>
          <article className="dropdown_content_holder">
            <div className="cartegories_sidebar">
              {cartegories.map((categories, index) => (
                <Cartsidebardrop
                  cartegory={categories}
                  index={index}
                  indexholder={indexholder}
                  onClick={setIndexholder}
                />
              ))}
            </div>
            <div className="cart_p_cards">
              <h3>
                {cartegories[indexholder]}
                <span>See all</span>
              </h3>
              <section className="card">
                {product.map((prevproduct) => {
                  return prevproduct.category === cartegories[indexholder] ? (
                    <Cartproduct
                      key={prevproduct.id}
                      image={prevproduct.image}
                      cdetails={prevproduct.title}
                      cprice={prevproduct.price}
                    />
                  ) : null;
                })}
              </section>

              {/* <div className="card">
                <div className="product_img">
                  <img src="" alt=""></img>
                </div>
                <div className="product_details"></div>
                <div className="product_price"></div>
              </div> */}
            </div>
          </article>
          <footer className="footer">
            <ul>
              <li>Home</li>
              <li>Catalog</li>
              <li>Contact</li>
              <li>Track Your Order</li>
            </ul>

            <ul className="log_footer">
              <li>
                <span>
                  <CiUser />
                </span>
                Login
              </li>
            </ul>
          </footer>
        </article>
      ) : null}

      <article className="search_bar_two">
        <search className="search_holder_tw0">
          <input type="search" placeholder="search" />
          <div className="search_icon_two">
            <IoIosSearch />
          </div>
        </search>
      </article>
    </header>
  );
};

export default Header;
