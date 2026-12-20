import React, { useState } from "react";
import "./Profile.css";

export default function Profile({ user, posts, onUpdateUser }) {
  const [subTab, setSubTab] = useState("posts");
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user.name, bio: user.bio, website: user.website });

  const myPosts = posts.filter((p) => p.username === user.username);
  const savedPosts = posts.filter((p) => p.saved);
  const displayed = subTab === "posts" ? myPosts : savedPosts;

  const handleSaveProfile = (e) => {
    e.preventDefault();
    onUpdateUser(form);
    setEditing(false);
  };

  return (
    <section className="profile-page">
      <header className="profile-header">
        <div className="profile-avatar-wrap">
          <img src={user.avatar} alt={user.username} />
        </div>

        <div className="profile-info">
          <div className="profile-top-row">
            <h2>{user.username}</h2>
            <button className="profile-btn" onClick={() => setEditing(true)}>
              Edit profile
            </button>
          </div>

          <div className="profile-stats">
            <span><strong>{myPosts.length}</strong> posts</span>
            <span><strong>{user.followers.toLocaleString()}</strong> followers</span>
            <span><strong>{user.following}</strong> following</span>
          </div>

          <div className="profile-bio">
            <strong>{user.name}</strong>
            <p>{user.bio}</p>
            {user.website && <a href={`https://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a>}
          </div>
        </div>
      </header>

      <div className="profile-tabs">
        <button className={subTab === "posts" ? "active" : ""} onClick={() => setSubTab("posts")}>
          POSTS
        </button>
        <button className={subTab === "saved" ? "active" : ""} onClick={() => setSubTab("saved")}>
          SAVED
        </button>
      </div>

      {displayed.length === 0 ? (
        <div className="profile-empty">No {subTab} yet.</div>
      ) : (
        <div className="profile-grid">
          {displayed.map((post) => (
            <div key={post.id} className="profile-grid-item">
              <img src={post.image} alt={post.caption} style={{ filter: post.filter || "none" }} />
              <div className="profile-grid-hover">
                <span>❤️ {post.likes}</span>
                <span>💬 {post.comments.length}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="edit-modal-overlay" onClick={() => setEditing(false)}>
          <form className="edit-modal" onClick={(e) => e.stopPropagation()} onSubmit={handleSaveProfile}>
            <h3>Edit Profile</h3>
            <label>
              Name
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label>
              Bio
              <textarea rows="3" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
            </label>
            <label>
              Website
              <input value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
            </label>
            <div className="edit-modal-actions">
              <button type="button" onClick={() => setEditing(false)}>Cancel</button>
              <button type="submit" className="primary-btn">Save</button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
