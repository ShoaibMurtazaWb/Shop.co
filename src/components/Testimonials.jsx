import { useState } from "react";
import "../css/Testimonials.css";

const reviews = Array.from({ length: 5 });

export default function CustomerReview() {
  const [activeIndex, setActiveIndex] = useState(1); 

  const CARD_WIDTH = 30; // rem
  const GAP = 1.5; // rem

  const translateX = `calc(-${activeIndex * (CARD_WIDTH + GAP)}rem + 50vw - ${
    CARD_WIDTH * 1.5
  }rem)`;

  return (
    <div className="testimonials-div">
      <div className="header-row">
        <h2 className="heading testimonials-heading">OUR HAPPY CUSTOMERS</h2>

        <div className="arrow-buttons">
          <button
            onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
            disabled={activeIndex === 0}
          >
            ←
          </button>
          <button
            onClick={() => setActiveIndex((i) => Math.min(3, i + 1))}
            disabled={activeIndex === 2}
          >
            →
          </button>
        </div>
      </div>

      <div
        className="testimonialCards-div"
        style={{ transform: `translateX(${translateX})` }}
      >
        {reviews.map((_, index) => (
          <div
            key={index}
            className={`testimonial-card ${
              index < activeIndex || index > activeIndex + 2 ? "blur-card" : ""
            }`}
          >
            <div className="user-rating">
              <div className="userStars-div">
                {Array.from({ length: 5 }).map((_, i) => (
                  <img
                    key={i}
                    className="userRating-star"
                    src="./assets/products/Star 1.svg"
                    alt="star"
                  />
                ))}
              </div>
            </div>

            <div className="userInfo-div">
              <h3 className="user-name">Sarah M.</h3>
              <img src="./assets/products/verifiedLogo.svg" alt="Verified" />
            </div>

            <p className="review-text">
              "I'm blown away by the quality and style of the clothes I received
              from Shop.co. Every piece exceeded my expectations."
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
