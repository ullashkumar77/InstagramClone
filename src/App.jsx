import React, { useState, useEffect } from "react";
import {
  INITIAL_USER,
  STORIES_DATA,
  INITIAL_POSTS,
  INITIAL_CHATS,
} from "./data/MockData"; 
import Sidebar from "./Components/Sidebar";
import Stories from "./Components/Stories";
import PostCard from "./Components/PostCard";
import Suggestions from "./Components/Suggestions";
import Explore from "./Components/Explore";
import Messages from "./Components/Messages";
import Profile from "./Components/Profile";
import CreatePostModal from "./Components/CreatepostModal";
import "./App.css";


export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState(INITIAL_USER);
  const [stories, setStories] = useState(STORIES_DATA);
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [showCreate, setShowCreate] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const handleMarkStorySeen = (storyId) => {
    setStories((prev) =>
      prev.map((s) => (s.id === storyId ? { ...s, seen: true } : s))
    );
  };

  const handleToggleLike = (postId) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const handleToggleSave = (postId) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, saved: !p.saved } : p))
    );
  };

  const handleAddComment = (postId, text) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                { id: Date.now().toString(), username: user.username, text },
              ],
            }
          : p
      )
    );
  };

  const handleCreatePost = ({ image, filter, caption, location }) => {
    const newPost = {
      id: `p_${Date.now()}`,
      username: user.username,
      verified: true,
      avatar: user.avatar,
      location,
      image,
      filter,
      caption,
      likes: 0,
      liked: false,
      saved: false,
      timeAgo: "JUST NOW",
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
    setActiveTab("home");
  };

  const handleSendMessage = (chatId, text) => {
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              messages: [
                ...chat.messages,
                { id: Date.now().toString(), sender: "me", text, time: "Just now" },
              ],
            }
          : chat
      )
    );
  };

  const filteredPosts = posts.filter(
    (p) =>
      p.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.caption.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app-shell">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onOpenCreate={() => setShowCreate(true)}
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode((d) => !d)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <main className="main-content">
        {activeTab === "home" && (
          <div className="home-layout">
            <div className="feed-column">
              <Stories stories={stories} onMarkSeen={handleMarkStorySeen} />
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    onToggleLike={handleToggleLike}
                    onToggleSave={handleToggleSave}
                    onAddComment={handleAddComment}
                  />
                ))
              ) : (
                <p className="empty-search">No posts match "{searchQuery}".</p>
              )}
            </div>
            <Suggestions user={user} onOpenProfile={() => setActiveTab("profile")} />
          </div>
        )}

        {activeTab === "explore" && <Explore />}

        {activeTab === "messages" && (
          <Messages
            chats={chats}
            onSendMessage={handleSendMessage}
            currentUser={user}
          />
        )}

        {activeTab === "profile" && (
          <Profile
            user={user}
            posts={posts}
            onUpdateUser={(updates) => setUser((prev) => ({ ...prev, ...updates }))}
          />
        )}
      </main>

      {showCreate && (
        <CreatePostModal
          onClose={() => setShowCreate(false)}
          onCreatePost={handleCreatePost}
        />
      )}
    </div>
  );
}
