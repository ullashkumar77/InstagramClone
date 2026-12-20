import React from "react";

export const InstagramLogo = () => (
  <span className="ig-wordmark" style={{ fontFamily: "'Billabong', 'Brush Script MT', cursive", fontSize: "28px", fontWeight: 500, letterSpacing: "0.5px" }}>
    Instagram
  </span>
);

export const HomeIcon = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
    <path d="M9.005 16.545a2.997 2.997 0 0 1 2.997-2.997A2.997 2.997 0 0 1 15 16.545V22h7V11.543L12 2 2 11.543V22h7.005Z" strokeLinejoin="round" />
  </svg>
);

export const SearchIcon = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? "2.8" : "2"}>
    <circle cx="10.5" cy="10.5" r="7.5" />
    <line x1="16.5" y1="16.5" x2="22" y2="22" strokeLinecap="round" />
  </svg>
);

export const ExploreIcon = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill={active ? "var(--bg-primary)" : "none"} stroke={active ? "var(--bg-primary)" : "currentColor"} />
  </svg>
);

export const MessengerIcon = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <line x1="22" y1="3" x2="9.218" y2="10.083" />
    <polygon points="11.698 20.334 22 3.001 2 3.001 9.218 10.084 11.698 20.334" />
  </svg>
);

export const HeartIcon = ({ filled, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "#ed4956" : "none"} stroke={filled ? "#ed4956" : "currentColor"} strokeWidth="2">
    <path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.1c0 3.492-2.657 6.322-6.112 9.424-1.394 1.251-2.587 2.244-3.388 2.871-.801-.627-1.994-1.62-3.388-2.871C5.157 15.422 2.5 12.592 2.5 9.1a4.989 4.989 0 0 1 4.708-5.196c1.825-.077 3.443.765 4.792 2.275 1.349-1.51 2.967-2.352 4.792-2.275Z" strokeLinejoin="round" />
  </svg>
);

export const CommentIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z" strokeLinejoin="round" />
  </svg>
);

export const SaveIcon = ({ filled }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
    <polygon points="20 21 12 13.44 4 21 4 3 20 3 20 21" strokeLinejoin="round" />
  </svg>
);

export const CreateIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <line x1="12" y1="8" x2="12" y2="16" strokeLinecap="round" />
    <line x1="8" y1="12" x2="16" y2="12" strokeLinecap="round" />
  </svg>
);

export const MoreIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="1.5" />
    <circle cx="6" cy="12" r="1.5" />
    <circle cx="18" cy="12" r="1.5" />
  </svg>
);

export const ThemeIcon = ({ dark }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    {dark ? (
      <>
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
      </>
    ) : (
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    )}
  </svg>
);

export const VerifiedBadge = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="#0095f6" style={{ flexShrink: 0 }}>
    <path d="M12 2l2.39 1.72 2.94-.18 1.07 2.74 2.57 1.44-.56 2.89 1.59 2.48-1.59 2.48.56 2.89-2.57 1.44-1.07 2.74-2.94-.18L12 22l-2.39-1.72-2.94.18-1.07-2.74-2.57-1.44.56-2.89L2 12l1.59-2.48-.56-2.89 2.57-1.44 1.07-2.74 2.94.18L12 2zm-1.2 13.4l5.2-5.2-1.4-1.4-3.8 3.8-1.8-1.8-1.4 1.4 3.2 3.2z" />
  </svg>
);
