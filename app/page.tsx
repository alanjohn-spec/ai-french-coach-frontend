"use client";

import { useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
export default function Home() {

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<string[]>([]);

  const sendMessage = async () => {

    if (!message) return;

    const res = await fetch(`${API_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();

    setChat([...chat, "You: " + message, "Tutor: " + data.reply]);

    setMessage("");
  };

  return (
    <div style={{padding:40, fontFamily:"Arial"}}>

      <h1>AI French Coach 🇫🇷</h1>

      <div style={{
        border:"1px solid #ccc",
        padding:20,
        height:300,
        overflowY:"scroll",
        marginBottom:20
      }}>
        {chat.map((msg, i) => (
          <div key={i}>{msg}</div>
        ))}
      </div>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Say something in French..."
        style={{width:"70%", padding:10}}
      />

      <button
        onClick={sendMessage}
        style={{padding:10, marginLeft:10}}
      >
        Send
      </button>

    </div>
  );
}