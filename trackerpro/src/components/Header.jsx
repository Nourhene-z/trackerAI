import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.username) {
      setUsername(user.username);
    }
  }, []);
  const handleDisconnect = (e) => {
    e.preventDefault();
    navigate("/");
  };
  return (
    <header className="admin-header">
      <h1 className="admin-dash">Admin Dashboard</h1>
      <div className="admin-header-profile">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="avatar"
          className="admin-header-avatar"
        />
        <span className="admin-header-name">{username || "User name"}</span>
        <a href="#" className="admin-header-logout" onClick={handleDisconnect}>
          disconnect
        </a>
      </div>
    </header>
  );
}
