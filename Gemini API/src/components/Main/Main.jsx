import React, { useState, useContext, useRef } from "react";
import "./Main.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/ContextProvider";

const Main = () => {
  const { messages, loading, onSent } = useContext(Context);
  const [prompt, setPrompt] = useState("");
  const [listening, setListening] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);

  const fileInputRef = useRef(null);

  const handleSend = () => {
    if (!prompt.trim() && !uploadedImage) return;

    onSent(prompt || "[Image uploaded]");
    setPrompt("");
    setUploadedImage(null);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  // 📂 Handle Gallery Upload
  const handleGalleryClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // 🎤 Handle Speech Recognition
  const handleMic = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setPrompt(transcript);
      onSent(transcript); // auto send after speech
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.start();
  };

  return (
    <div className="main">
      {/* Top navigation */}
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} alt="User" />
      </div>

      <div className="main-container">
        {/* Greeting if no messages */}
        {messages.length === 0 && !loading ? (
          <div className="greet">
            <p>
              <span>Hello, Dev.</span>
            </p>
            <p>How can I help you today?</p>
          </div>
        ) : (
          <div className="chat-box">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-message ${msg.role === "user" ? "user" : "ai"}`}
              >
                <p>{msg.text}</p>
              </div>
            ))}

            {/* Show uploaded image preview */}
            {uploadedImage && (
              <div className="chat-message user">
                <img
                  src={uploadedImage}
                  alt="Uploaded"
                  style={{ maxWidth: "200px", borderRadius: "8px" }}
                />
              </div>
            )}

            {loading && (
              <div className="chat-message ai">
                <p>Thinking...</p>
              </div>
            )}
          </div>
        )}

        {/* Search box */}
        <div className="main-bottom">
          <div className="search-box">
            <input
              type="text"
              placeholder="Enter a prompt here..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={handleKeyPress}
            />

            <div>
              {/* 📂 Gallery icon */}
              <img
                src={assets.gallery_icon}
                alt="Gallery"
                style={{ cursor: "pointer" }}
                onClick={handleGalleryClick}
              />
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleFileChange}
              />

              {/* 🎤 Mic icon */}
              <img
                src={assets.mic_icon}
                alt="Mic"
                style={{
                  cursor: "pointer",
                  filter: listening ? "drop-shadow(0 0 5px red)" : "none",
                }}
                onClick={handleMic}
              />

              {/* 🚀 Send icon */}
              <img
                src={assets.send_icon}
                alt="Send"
                onClick={handleSend}
                style={{ cursor: "pointer" }}
              />
            </div>
          </div>

          <p className="bottom-info">
            Gemini may display inaccurate info, including about people, so
            double-check its responses.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;
