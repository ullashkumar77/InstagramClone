import React, { useState } from "react";
import { IMAGE_FILTERS } from "../data/MockData";
import "./CreatepostModal.css";

const SAMPLE_IMAGE =
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000&fit=crop";

export default function CreatePostModal({ onClose, onCreatePost }) {
  const [imageUrl, setImageUrl] = useState(SAMPLE_IMAGE);
  const [filter, setFilter] = useState("none");
  const [caption, setCaption] = useState("");
  const [location, setLocation] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageUrl(URL.createObjectURL(file));
    }
  };

  const handleShare = () => {
    onCreatePost({
      image: imageUrl,
      filter,
      caption: caption.trim() || "New moment captured ✨",
      location: location.trim(),
    });
    onClose();
  };

  return (
    <div className="create-overlay" onClick={onClose}>
      <div className="create-modal" onClick={(e) => e.stopPropagation()}>
        <div className="create-header">
          <button onClick={onClose}>Cancel</button>
          <strong>Create new post</strong>
          <button className="share-btn" onClick={handleShare}>
            Share
          </button>
        </div>

        <div className="create-body">
          <div className="create-preview">
            <img src={imageUrl} alt="Preview" style={{ filter }} />
            <label className="upload-pill">
              Upload photo
              <input type="file" accept="image/*" hidden onChange={handleFileChange} />
            </label>
          </div>

          <div className="create-controls">
            <textarea
              placeholder="Write a caption..."
              rows="4"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
            />
            <input
              type="text"
              placeholder="Add location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <div className="filter-section">
              <span>Filters</span>
              <div className="filter-grid">
                {IMAGE_FILTERS.map((f) => (
                  <button
                    key={f.name}
                    className={`filter-chip ${filter === f.value ? "active" : ""}`}
                    onClick={() => setFilter(f.value)}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
