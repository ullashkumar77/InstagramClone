import React from "react";
import { EXPLORE_ITEMS } from "../data/MockData";
import "./Explore.css";

export default function Explore() {
  return (
    <section className="explore-container">
      <div className="explore-grid">
        {EXPLORE_ITEMS.map((item) => (
          <div key={item.id} className="explore-tile">
            <img src={item.image} alt="Explore post" />
            <div className="explore-overlay">
              <span>❤️ {item.likes}</span>
              <span>💬 {item.comments}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
