/**
 * @fileoverview Primary navigation bar linking the Chat, How to Play, About, and Settings routes.
 */

import React from "react";
import { NavLink } from "react-router-dom";
import "./navbar.css";

/**
 * Renders the top navigation links with active-route styling via React Router.
 * @returns {JSX.Element} Navigation bar element.
 */
function Navbar() {
  return (
    <nav className="navbar" aria-label="Primary navigation">
      <ul className="nav-links">
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/how-to-play">How to Play</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/settings">Settings</NavLink></li>
      </ul>
    </nav>
  );
}

export default Navbar;
