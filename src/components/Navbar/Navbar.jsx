import React from "react";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Oseji Ifeanyi</h2>
      <ul className="nav-links">
        <li>Home</li>
        <li>Features</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}