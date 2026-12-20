import React, { useState } from "react";
import { SUGGESTIONS_DATA } from "../data/MockData";
import "./Suggestions.css";

export default function Suggestions({ user, onOpenProfile }) {
  const [followed, setFollowed] = useState({});

  const toggleFollow = (id) => {
    setFollowed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <aside className="suggestions-panel">
      <div className="suggestions-user" onClick={onOpenProfile}>
        <img src={user.avatar} alt={user.username} />
        <div className="suggestions-user-info">
          <strong>{user.username}</strong>
          <span>{user.name}</span>
        </div>
        <button className="suggestions-action">Switch</button>
      </div>

      <div className="suggestions-header">
        <span>Suggested for you</span>
        <button>See All</button>
      </div>

      <div className="suggestions-list">
        {SUGGESTIONS_DATA.map((item) => (
          <div key={item.id} className="suggestion-row">
            <img src={item.avatar} alt={item.username} />
            <div className="suggestion-info">
              <strong>{item.username}</strong>
              <span>{item.subtitle}</span>
            </div>
            <button
              className={`suggestions-action ${followed[item.id] ? "following" : ""}`}
              onClick={() => toggleFollow(item.id)}
            >
              {followed[item.id] ? "Following" : "Follow"}
            </button>
          </div>
        ))}
      </div>

      <footer className="suggestions-footer">
        About · Help · Press · API · Jobs · Privacy · Terms · Locations
        <br />
        <br />
        © 2026 INSTAGRAM CLONE
      </footer>
    </aside>
  );
}
