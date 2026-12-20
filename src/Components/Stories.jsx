import React, { useState, useEffect } from "react";
import "./Stories.css";

export default function Stories({ stories, onMarkSeen }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [progress, setProgress] = useState(0);

  const activeStory = activeIndex !== null ? stories[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    onMarkSeen(stories[activeIndex].id);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (activeIndex < stories.length - 1) {
            setActiveIndex(activeIndex + 1);
          } else {
            setActiveIndex(null);
          }
          return 0;
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [activeIndex]);

  return (
    <>
      <section className="stories-bar">
        {stories.map((story, idx) => (
          <button
            key={story.id}
            className="story-item"
            onClick={() => setActiveIndex(idx)}
          >
            <div className={`story-ring ${story.seen ? "seen" : ""}`}>
              <img src={story.avatar} alt={story.username} />
            </div>
            <span className="story-username">{story.username}</span>
          </button>
        ))}
      </section>

      {activeStory && (
        <div className="story-modal-overlay" onClick={() => setActiveIndex(null)}>
          <div className="story-viewer" onClick={(e) => e.stopPropagation()}>
            <div className="story-progress-track">
              <div className="story-progress-fill" style={{ width: `${progress}%` }} />
            </div>

            <div className="story-viewer-header">
              <div className="story-viewer-user">
                <img src={activeStory.avatar} alt={activeStory.username} />
                <strong>{activeStory.username}</strong>
                <span>{activeStory.time}</span>
              </div>
              <button className="story-close-btn" onClick={() => setActiveIndex(null)}>
                ✕
              </button>
            </div>

            <img src={activeStory.image} alt="Story" className="story-viewer-img" />

            <div className="story-nav-zones">
              <div
                onClick={() => activeIndex > 0 && setActiveIndex(activeIndex - 1)}
              />
              <div
                onClick={() =>
                  activeIndex < stories.length - 1
                    ? setActiveIndex(activeIndex + 1)
                    : setActiveIndex(null)
                }
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
