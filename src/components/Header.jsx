import React from "react";
import "../css/header.css";

export default function Header() {
  return (
    <>
      {/* Top Notification */}
      <div className="headNotify flex flex-center">
        <span>
          Sign up and get 20% off to your first order.
          <a href="#" className="signUpNotify">
            {" "}
            Sign Up Now
          </a>
        </span>
        <span className="closeNotify">X</span>
      </div>

      {/* Main Header */}
      <header className="headerDiv flex flex-between">
        {/* LEFT: Logo + Nav */}
        <div className="headerLeft flex flex-gap-md">
          <div className="siteLogo">
            <img src="/SHOP.CO.svg" alt="SHOP.CO Logo" />
          </div>

          <nav className="navBar">
            <ul className="flex flex-gap-md">
              <li>
                <a href="#">Shop</a>
              </li>
              <li>
                <a href="#">On Sale</a>
              </li>
              <li>
                <a href="#">New Arrivals</a>
              </li>
              <li>
                <a href="#">Brands</a>
              </li>
            </ul>
          </nav>
        </div>

        {/* CENTER: Search */}
        <div className="searchBar flex flex-gap-sm">
          <img src="/assets/search.svg" alt="Search" />
          <input type="text" placeholder="Search for products..."  />
        </div>

        {/* RIGHT: Icons */}
        <div className="cartLogin flex flex-gap-sm">
          <img src="/assets/Cart.svg" alt="Cart" />
          <img src="/assets/Login.svg" alt="Account" />
        </div>
      </header>
    </>
  );
}
