export const INITIAL_USER = {
  username: "alex.creates",
  name: "Alex Rivera",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop",
  bio: "Visual Designer & Photographer\nCapturing light, cities & minimalism.\nSan Francisco, CA",
  website: "alexrivera.studio",
  followers: 1428,
  following: 312,
};

export const STORIES_DATA = [
  {
    id: "s1",
    username: "Chris Hemsworth",
    avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNmPhxbM1n3K3pTbbOOuKGru_SNR4Rd1yyjzwEQYWLHA&s=10",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNmPhxbM1n3K3pTbbOOuKGru_SNR4Rd1yyjzwEQYWLHA&s=10",
    time: "2h",
    seen: false,
  },
  {
    id: "s2",
    username: "Chris Evans",
    avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRorPP7cKs_SI_4NzwiX5upB9DNZ4681ya1sOaASSIULA&s=10",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRorPP7cKs_SI_4NzwiX5upB9DNZ4681ya1sOaASSIULA&s=10",
    time: "4h",
    seen: false,
  },
  {
    id: "s3",
    username: "RDJ",
    avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7xxpVhZKA7G4ienbu8EH7oFqKt4ieKXGRshpMQDtI9Cdq9HtTpnPb9ujYkouAfpR2u_YkhilZpuBkInNxsEUV1-dhlFFKBvbCfqf5x8QI&s=10",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&fit=crop",
    time: "5h",
    seen: false,
  },
  {
    id: "s4",
    username: "noah.arch",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&fit=crop",
    time: "7h",
    seen: false,
  },
  {
    id: "s5",
    username: "sofia.kitchen",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&fit=crop",
    time: "9h",
    seen: true,
  },
  {
    id: "s6",
    username: "kai.surf",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=900&fit=crop",
    time: "12h",
    seen: true,
  },
];

export const INITIAL_POSTS = [

   {
    id: "p1",
    username: "RDJ",
    verified: true,
    avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7xxpVhZKA7G4ienbu8EH7oFqKt4ieKXGRshpMQDtI9Cdq9HtTpnPb9ujYkouAfpR2u_YkhilZpuBkInNxsEUV1-dhlFFKBvbCfqf5x8QI&s=10",
    location: "Kyoto, Japan",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDyhZh8ttlcTCtFK8rwWbw9bxDi3p7hVHEPrDEei2_Gg&s=10",
    caption: "18/12/2026",
    likes: 28123541,
    liked: false,
    saved: false,
    timeAgo: "2 HOURS AGO",
    comments: [
      { id: "c1", username: "liam_travels", text: "Excellent movie" },
      { id: "c2", username: "elena.coffee", text: "nice" },
    ],
  },

  ,
  {
    id: "p2",
    username: "Chris Evans",
    verified: true,
    avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRorPP7cKs_SI_4NzwiX5upB9DNZ4681ya1sOaASSIULA&s=10",
    location: "Kyoto, Japan",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkaR1YiwII75yGAizbbZYWmS2IT30sxwqYquNq2_tF3g&s=10",
    caption: "#Avengers Doomsday",
    likes: 28102141,
    liked: false,
    saved: false,
    timeAgo: "2 HOURS AGO",
    comments: [
      { id: "c1", username: "liam_travels", text: "Unbeatable action" },
      { id: "c2", username: "elena.coffee", text: "this Decade most loved movie" },
    ],
  },

    {
    id: "p2",
    username: "Chris Hemsworth",
    verified: true,
    avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRorPP7cKs_SI_4NzwiX5upB9DNZ4681ya1sOaASSIULA&s=10",
    location: "",
    image: "https://deadline.com/wp-content/uploads/2026/12/chris-hemsworth-thor-avengers-doomsday.jpg",
    caption: "#Avengers Doomsday",
    likes: 1214094,
    liked: true,
    saved: true,
    timeAgo: "5 HOURS AGO",
    comments: [
      { id: "c3", username: "alex.creates", text: "" },
    ],
  },
  
  {
    id: "p2",
    username: "noah.arch",
    verified: false,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    location: "Copenhagen, Denmark",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1000&fit=crop",
    caption: "Clean lines, warm oak, and afternoon light. Minimalist interiors done right.",
    likes: 1294,
    liked: true,
    saved: true,
    timeAgo: "5 HOURS AGO",
    comments: [
      { id: "c3", username: "alex.creates", text: "That natural light is everything." },
    ],
  },
  {
    id: "p3",
    username: "alex.creates",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop",
    location: "Big Sur, California",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1000&fit=crop",
    caption: "Fog rolling over the coast right before sunset. Weekend reset complete.",
    likes: 942,
    liked: false,
    saved: false,
    timeAgo: "1 DAY AGO",
    comments: [
      { id: "c4", username: "maya.lens", text: "Moody tones on point!" },
    ],
  },
];

export const SUGGESTIONS_DATA = [
  {
    id: "sg1",
    username: "minimal.spaces",
    subtitle: "Followed by noah.arch + 4 more",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&h=150&fit=crop",
  },
  {
    id: "sg2",
    username: "studio.nordic",
    subtitle: "Suggested for you",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop",
  },
  {
    id: "sg3",
    username: "urban.frames",
    subtitle: "Followed by maya.lens",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop",
  },
  {
    id: "sg4",
    username: "claire.bakes",
    subtitle: "New to Instagram",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop",
  },
];

export const EXPLORE_ITEMS = [
  { id: "e1", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&fit=crop", likes: "14.2K", comments: 320 },
  { id: "e2", image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&fit=crop", likes: "8.9K", comments: 145 },
  { id: "e3", image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=600&fit=crop", likes: "4.1K", comments: 89 },
  { id: "e4", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&fit=crop", likes: "22.5K", comments: 612 },
  { id: "e5", image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=600&fit=crop", likes: "6.7K", comments: 102 },
  { id: "e6", image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&fit=crop", likes: "19.3K", comments: 408 },
  { id: "e7", image: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=600&fit=crop", likes: "11.1K", comments: 215 },
  { id: "e8", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&fit=crop", likes: "31.4K", comments: 740 },
  { id: "e9", image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&fit=crop", likes: "17.8K", comments: 295 },
];

export const INITIAL_CHATS = [
  {
    id: "ch1",
    username: "maya.lens",
    name: "Maya Lin",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    active: "Active 12m ago",
    messages: [
      { id: "m1", sender: "them", text: "Hey! Loved your Big Sur shots 🔥", time: "10:15 AM" },
      { id: "m2", sender: "me", text: "Thank you!! Your Kyoto post is insane too.", time: "10:18 AM" },
      { id: "m3", sender: "them", text: "Are you shooting downtown this weekend?", time: "10:20 AM" },
    ],
  },
  {
    id: "ch2",
    username: "noah.arch",
    name: "Noah Berg",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    active: "Active now",
    messages: [
      { id: "m4", sender: "them", text: "Sent over the studio preset link!", time: "Yesterday" },
      { id: "m5", sender: "me", text: "Got it, appreciate you 🙌", time: "Yesterday" },
    ],
  },
];

export const IMAGE_FILTERS = [
  { name: "Normal", value: "none" },
  { name: "Clarendon", value: "contrast(1.2) saturate(1.35)" },
  { name: "Gingham", value: "brightness(1.05) hue-rotate(-10deg) sepia(0.15)" },
  { name: "Moon", value: "grayscale(1) contrast(1.1) brightness(1.1)" },
  { name: "Lark", value: "contrast(0.9) brightness(1.1) saturate(1.1)" },
  { name: "Juno", value: "sepia(0.15) contrast(1.15) saturate(1.4)" },
];
