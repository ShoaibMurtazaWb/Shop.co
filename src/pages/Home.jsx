import React from "react";
import "../css/home.css";
import NewArival from "../components/NewArrival";
import TopSelling from "../components/TopSelling";
import Testimonials from "../components/Testimonials"
import Footer from "../components/Footer";
export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="hero">
        <div className="leftHero">
          <h2>FIND CLOTHES THAT MATCHES YOUR STYLE</h2>
          <p>
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </p>
          <button>Shop Now</button>
          <div className="counter">
            <div className="counterItem">
              <p>200+</p>
              <p>International Brands</p>
            </div>
            <div className="counterItem">
              <p>2,000+</p>
              <p>High-Quality Products</p>
            </div>
            <div className="counterItem">
              <p>30,000+</p>
              <p>Happy Customers</p>
            </div>
          </div>
        </div>
        <div className="rightHero">
          <img
            className="heroStar heroStarTop"
            src="/assets/heroStar.svg"
            alt=""
          />
          <img
            className="heroStar heroStarCenter"
            src="/assets/heroStar.svg"
            alt=""
          />
          <div className="heroModel"></div>
        </div>
      </div>
      {/* Slider */}
      <div className="slider">
        <img
          className="sliderImg"
          src="/assets/versace-logo.svg"
          alt="Versace"
        />
        <img className="sliderImg" src="/assets/zara-logo.svg" alt="Zara" />
        <img className="sliderImg" src="/assets/gucci-logo.svg" alt="Gucci" />
        <img className="sliderImg" src="/assets/prada-logo.svg" alt="Parada" />
        <img
          className="sliderImg"
          src="/assets/calvin-klein-logo.svg"
          alt="Calvin Klein"
        />
      </div>
      {/* New Arrival */}
      <NewArival />
      <hr className="hr" />
      {/* Top Selling */}
      <TopSelling />
      {/* Browse By Dress Style */}
      <section className="browserDressStyle">
        <h2 className="heading">BROWSE BY DRESS STYLE</h2>

        <div className="dressStyle-grid">
          {/* Card 1 - 30% */}
          <div className="dressStyle-card">
            <img src="./assets/products/image 11.png" alt="Casual Wear" />
            <div className="card-title">Casual</div>
          </div>

          {/* Card 2 - 70% */}
          <div className="dressStyle-card">
            <img src="./assets/products/image 13.png" alt="Formal Wear" />
            <div className="card-title">Formal</div>
          </div>

          {/* Card 3 - 70% */}
          <div className="dressStyle-card">
            <img src="./assets/products/image 12.png" alt="Party Wear" />
            <div className="card-title">Party</div>
          </div>

          {/* Card 4 - 30% */}
          <div className="dressStyle-card">
            <img src="./assets/products/image 14.png" alt="Gym Wear" />
            <div className="card-title">Gym</div>
          </div>
        </div>
      </section>
      {/* Testimonials */}
      <Testimonials />

      {/* Footer */}
      <Footer></Footer>
    </>
  );
}
