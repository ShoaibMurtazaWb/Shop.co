import React from "react";
import "../css/TopSelling.css";

export default function TopSelling() {
  return (
    <>
      <div className="topSelling">
        <h2 className="heading">TOP SELLING</h2>

        <div className="products">
          {/* This creates an array of 4 items and maps them to your JSX */}
          {Array.from({ length: 4 }).map((_, index) => (
            <div className="product" key={index}>
              <img
                className="product-thumbnail"
                src="./assets/products/Top Selling 1.png"
                alt="Product"
              />
              <div className="product-detail">
                <h3 className="product-name">VERTICAL STRIPED SHIRT</h3>
                <div className="rating">
                  <div className="stars">
                    <img
                      className="rating-star"
                      src="./assets/products/Star 1.svg"
                      alt="star"
                    />
                    <img
                      className="rating-star"
                      src="./assets/products/Star 1.svg"
                      alt="star"
                    />
                  </div>
                    <div className="ratingNo">
                        <p>4 /5</p>
                    </div>
                </div>
                <div className="price-div">
                  <p className="price">$212</p>
                  <p className="previous-price">$232</p>
                  <p className="disc">-20%</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="view-all-prod-btn">View All</button>
      </div>
    </>
  );
}
