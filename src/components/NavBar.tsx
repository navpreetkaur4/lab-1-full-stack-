import React from "react";
import "./Nav.css"; // optional stylesheet for styling

const Nav: React.FC = () => {
  return (
    <nav className="navbar">
      {/* Logo from public folder */}
      <img src="/vite.svg" alt="Pixell River logo" className="logo" />

      {/* Navigation links */}
      <ul className="nav-links">
        <li><a href="#">Employees</a></li>
        <li><a href="#">Organization</a></li>
      </ul>
    </nav>
  );
};

export default Nav;
