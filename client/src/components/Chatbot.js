import { useState } from "react";
import API from "../services/api";

function ChatBot() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = {
      sender: "You",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await API.post("/chat", {
        message,
      });

      const aiMessage = {
        sender: "AI",
        text: res.data.reply,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      alert("Failed to get AI response");
    }

    setMessage("");
    setLoading(false);
  };

  return (
    <div className="card mt-5 shadow p-4">
      <h3 className="text-center">🤖 AI Shopping Assistant</h3>

      <div
        className="border rounded p-3 mt-3"
        style={{
          height: "350px",
          overflowY: "auto",
          backgroundColor: "#f8f9fa",
        }}
      >
        {messages.length === 0 && (
          <p className="text-muted">Ask me anything about the products.</p>
        )}

        {messages.map((msg, index) => (
          <div key={index} className="mb-3">
            <strong>{msg.sender}:</strong>
            <br />
            {msg.text}
          </div>
        ))}

        {loading && (
          <p>
            <strong>AI:</strong> Thinking...
          </p>
        )}
      </div>

      <div className="d-flex mt-3">
        <input
          type="text"
          className="form-control me-2"
          placeholder="Ask something..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
        />

        <button className="btn btn-primary" onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatBot;
