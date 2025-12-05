// src/context/ContextProvider.jsx
// src/context/ContextProvider.jsx
import { createContext, useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

export const Context = createContext();

const API_KEY = "AIzaSyC5ze2jNmnvwkzf_VFnUmJkAP2MyybkvFg";
const genAI = new GoogleGenerativeAI(API_KEY);

const ContextProvider = (props) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [recents, setRecents] = useState([]);

  const onSent = async (prompt) => {
    if (!prompt) return;

    // Add to messages (user)
    setMessages((prev) => [...prev, { role: "user", text: prompt }]);
    // Add to recents if new
    setRecents((prev) => {
      if (!prev.includes(prompt)) {
        return [prompt, ...prev];
      }
      return prev;
    });

    setLoading(true);

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(prompt);
      const text = result.response.text();

      setMessages((prev) => [...prev, { role: "ai", text }]);
    } catch (error) {
      console.error("Error generating content:", error);
    } finally {
      setLoading(false);
    }
  };

  const contextValue = {
    messages,
    loading,
    recents,
    onSent,
    setMessages
  };

  return (
    <Context.Provider value={contextValue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;