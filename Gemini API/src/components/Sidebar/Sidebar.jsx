import React, { useState, useContext } from "react";
import "./Sidebar.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/ContextProvider";

const Sidebar = () => {
  const [extended, setExtended] = useState(false);
  const { recents, onSent, setMessages } = useContext(Context);

  const handleRecentClick = (prompt) => {
    setMessages([]); // clear old chat
    onSent(prompt);
  };

  return (
    <div className="sidebar">
      <div className="top">
        <img
          onClick={() => setExtended((prev) => !prev)}
          className="menu"
          src={assets.menu_icon}
          alt=""
        />
        <div className="new-chat" onClick={() => setMessages([])}>
          <img src={assets.plus_icon} alt="" />
          {extended ? <p>New Chat</p> : null}
        </div>
        {extended && recents.length > 0 && (
          <div className="recent">
            <p className="recent-title">Recent</p>
            {recents.map((item, idx) => (
              <div
                key={idx}
                className="recent-entry"
                onClick={() => handleRecentClick(item)}
                style={{ cursor: "pointer" }}
              >
                <img src={assets.message_icon} alt="" />
                <p>{item.length > 20 ? item.slice(0, 20) + "..." : item}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="bottom">
        <div className="bottom-item recent-entry">
          <img src={assets.question_icon} alt="" />
          {extended ? <p>Help</p> : null}
        </div>
        <div className="bottom-item recent-entry">
          <img src={assets.history_icon} alt="" />
          {extended ? <p>Activity</p> : null}
        </div>
        <div className="bottom-item recent-entry">
          <img src={assets.setting_icon} alt="" />
          {extended ? <p>Setting</p> : null}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
