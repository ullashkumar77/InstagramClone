import React, { useState } from "react";
import "./Messages.css";

export default function Messages({ chats, onSendMessage, currentUser }) {
  const [selectedId, setSelectedId] = useState(chats[0]?.id);
  const [draft, setDraft] = useState("");

  const activeChat = chats.find((c) => c.id === selectedId) || chats[0];

  const handleSend = (e) => {
    e.preventDefault();
    if (!draft.trim() || !activeChat) return;
    onSendMessage(activeChat.id, draft.trim());
    setDraft("");
  };

  return (
    <section className="messages-layout">
      <div className="messages-list">
        <div className="messages-list-header">
          <strong>{currentUser.username}</strong>
        </div>
        {chats.map((chat) => {
          const lastMsg = chat.messages[chat.messages.length - 1];
          return (
            <button
              key={chat.id}
              className={`chat-thread ${chat.id === activeChat?.id ? "active" : ""}`}
              onClick={() => setSelectedId(chat.id)}
            >
              <img src={chat.avatar} alt={chat.username} />
              <div className="chat-thread-meta">
                <strong>{chat.name}</strong>
                <span>{lastMsg?.text}</span>
              </div>
            </button>
          );
        })}
      </div>

      {activeChat && (
        <div className="messages-chat">
          <div className="chat-header">
            <img src={activeChat.avatar} alt={activeChat.username} />
            <div>
              <strong>{activeChat.name}</strong>
              <span>{activeChat.active}</span>
            </div>
          </div>

          <div className="chat-history">
            {activeChat.messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-bubble ${msg.sender === "me" ? "me" : "them"}`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <form className="chat-input-bar" onSubmit={handleSend}>
            <input
              type="text"
              placeholder="Message..."
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            {draft.trim() && <button type="submit">Send</button>}
          </form>
        </div>
      )}
    </section>
  );
}
