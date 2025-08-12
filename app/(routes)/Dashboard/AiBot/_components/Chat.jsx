import React, { useState } from "react";
import { getChatbotResponse } from "../../../../../utils/api";

export default function Chat() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage = { role: "user", content: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");

        try {
            setIsTyping(true);
            const botResponse = await getChatbotResponse(input);
            setMessages((prev) => [...prev, { role: "bot", content: botResponse }]);
        } catch (error) {
            console.error(error);
            setMessages((prev) => [
                ...prev,
                { role: "bot", content: "Sorry, something went wrong." },
            ]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div style={{ maxWidth: "600px", margin: "auto", padding: "20px" }}>
            <div style={{ maxHeight: "400px", overflowY: "auto", border: "1px solid #ccc", padding: "10px" }}>
                {messages.map((msg, index) => (
                    <div key={index} style={{ margin: "10px 0", textAlign: msg.role === "user" ? "right" : "left" }}>
                        <strong>{msg.role === "user" ? "You" : "Bot"}:</strong> {msg.content}
                    </div>
                ))}
                {isTyping && <div><em>Bot is typing...</em></div>}
            </div>
            <div style={{ display: "flex", marginTop: "10px" }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    style={{ flexGrow: 1, marginRight: "10px", padding: "10px" }}
                    placeholder="Type your message..."
                />
                <button onClick={handleSend} style={{ padding: "10px 20px" }}>Send</button>
            </div>
        </div>
    );
}
