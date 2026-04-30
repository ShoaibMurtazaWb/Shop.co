import React from "react";
import "../css/newArrival.css";

export default function NewArival() {
  return (
    <>
      <div className="newArrival">
        <h2 className="heading">NEW ARRIVALS</h2>

        <div className="products">
          {/* This creates an array of 4 items and maps them to your JSX */}
          {Array.from({ length: 4 }).map((_, index) => (
            <div className="product" key={index}>
              <img
                className="product-thumbnail"
                src="./assets/products/image 7.png"
                alt="Product"
              />
              <div className="product-detail">
                <h3 className="product-name">T-SHIRT WITH TAPE DETAILS</h3>
                <div className="rating">
                  <div className="stars">
                    <img
                      className="rating-star"
                      src="./assets/products/Star 1.svg"
                      alt="star"
                    />
                    <p>3.5/5</p>
                  </div>
                </div>
                <div className="price-div">
                  <p className="price">$120</p>
                  <p className="previous-price">$120</p>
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
