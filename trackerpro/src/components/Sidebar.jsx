import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/En-tête__3_-removebg-preview.png";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <img src={logo} alt="Logo" />
      </div>
      <nav className="sidebar-nav">
        <a href="#" className="sidebar-link">
          Dashboard
        </a>
        <Link to="/user-management" className="sidebar-linkk">
          User Management
        </Link>
      </nav>
    </aside>
  );
}
