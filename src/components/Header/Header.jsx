import React from "react";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <h1 className="logo">MyPortfolio</h1>
      <nav>
        <a href="#">Home</a>
        <a href="#features">Features</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}