import React, { useState } from "react";
import {
  HeartIcon,
  CommentIcon,
  MessengerIcon,
  SaveIcon,
  MoreIcon,
  VerifiedBadge,
} from "./Icons";
import "./PostCard.css";

export default function PostCard({ post, onToggleLike, onToggleSave, onAddComment }) {
  const [commentText, setCommentText] = useState("");
  const [showBigHeart, setShowBigHeart] = useState(false);

  const handleDoubleClick = () => {
    if (!post.liked) {
      onToggleLike(post.id);
    }
    setShowBigHeart(true);
    setTimeout(() => setShowBigHeart(false), 750);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(post.id, commentText.trim());
    setCommentText("");
  };

  return (
    <article className="post-card">
      <header className="post-header">
        <div className="post-user">
          <div className="post-avatar-ring">
            <img src={post.avatar} alt={post.username} />
          </div>
          <div className="post-user-meta">
            <div className="post-username-row">
              <strong>{post.username}</strong>
              {post.verified && <VerifiedBadge />}
            </div>
            {post.location && <span className="post-location">{post.location}</span>}
          </div>
        </div>
        <button aria-label="More options">
          <MoreIcon />
        </button>
      </header>

      <div className="post-media" onDoubleClick={handleDoubleClick}>
        <img
          src={post.image}
          alt={post.caption}
          style={{ filter: post.filter || "none" }}
        />
        {showBigHeart && (
          <div className="double-tap-heart">
            <HeartIcon filled size={88} />
          </div>
        )}
      </div>

      <div className="post-actions">
        <div className="post-actions-left">
          <button onClick={() => onToggleLike(post.id)} aria-label="Like">
            <HeartIcon filled={post.liked} />
          </button>
          <button aria-label="Comment">
            <CommentIcon />
          </button>
          <button aria-label="Share">
            <MessengerIcon />
          </button>
        </div>
        <button onClick={() => onToggleSave(post.id)} aria-label="Save">
          <SaveIcon filled={post.saved} />
        </button>
      </div>

      <div className="post-body">
        <div className="post-likes">{post.likes.toLocaleString()} likes</div>

        <p className="post-caption">
          <strong>{post.username}</strong> {post.caption}
        </p>

        {post.comments.length > 0 && (
          <div className="post-comments">
            {post.comments.map((c) => (
              <p key={c.id} className="post-comment">
                <strong>{c.username}</strong> {c.text}
              </p>
            ))}
          </div>
        )}

        <time className="post-time">{post.timeAgo}</time>
      </div>

      <form className="post-comment-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Add a comment..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
        />
        {commentText.trim() && (
          <button type="submit" className="post-comment-submit">
            Post
          </button>
        )}
      </form>
    </article>
  );
}
