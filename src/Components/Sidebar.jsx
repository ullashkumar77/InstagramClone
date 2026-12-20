import React from "react";
import {
  InstagramLogo,
  HomeIcon,
  SearchIcon,
  ExploreIcon,
  MessengerIcon,
  HeartIcon,
  CreateIcon,
  ThemeIcon,
} from "./Icons";
import "./Sidebar.css";

export default function Sidebar({
  activeTab,
  setActiveTab,
  user,
  onOpenCreate,
  darkMode,
  toggleDarkMode,
  searchQuery,
  setSearchQuery,
}) {
  const navItems = [
    { id: "home", label: "Home", icon: <HomeIcon active={activeTab === "home"} /> },
    { id: "explore", label: "Explore", icon: <ExploreIcon active={activeTab === "explore"} /> },
    { id: "messages", label: "Messages", icon: <MessengerIcon active={activeTab === "messages"} /> },
    { id: "create", label: "Create", icon: <CreateIcon />, action: onOpenCreate },
    {
      id: "profile",
      label: "Profile",
      icon: (
        <img
          src={user.avatar}
          alt={user.username}
          className={`nav-avatar ${activeTab === "profile" ? "active" : ""}`}
        />
      ),
    },
  ];

  return (
    <>
      {/* Mobile Top Header */}
      <header className="mobile-header">
        <button onClick={() => setActiveTab("home")}>
          <InstagramLogo />
        </button>
        <div className="mobile-header-actions">
          <input
            type="text"
            className="mobile-search"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (activeTab !== "home") setActiveTab("home");
            }}
          />
          <button onClick={toggleDarkMode} aria-label="Toggle theme">
            <ThemeIcon dark={darkMode} />
          </button>
        </div>
      </header>

      {/* Desktop / Tablet Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo" onClick={() => setActiveTab("home")}>
          <InstagramLogo />
        </div>

        <div className="sidebar-search">
          <SearchIcon active={Boolean(searchQuery)} />
          <input
            type="text"
            placeholder="Search posts or users..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (activeTab !== "home") setActiveTab("home");
            }}
          />
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`sidebar-item ${activeTab === item.id ? "active" : ""}`}
              onClick={() => (item.action ? item.action() : setActiveTab(item.id))}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span className="sidebar-label">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="sidebar-item" onClick={toggleDarkMode}>
            <span className="sidebar-icon">
              <ThemeIcon dark={darkMode} />
            </span>
            <span className="sidebar-label">{darkMode ? "Light mode" : "Dark mode"}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="mobile-bottom-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className="mobile-nav-btn"
            onClick={() => (item.action ? item.action() : setActiveTab(item.id))}
            aria-label={item.label}
          >
            {item.icon}
          </button>
        ))}
      </nav>
    </>
  );
}
