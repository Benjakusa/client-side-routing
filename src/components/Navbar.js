import React from 'react'
import '../css/navbar.css'
import { NavLink } from 'react-router-dom';



function Navbar() {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <NavLink exact to="/home">Home</NavLink>
          </li>
          <li>
            <NavLink exact to="/About">About Us</NavLink>
          </li>
          <li>
            <NavLink exact to="/Contact">Contact Us</NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar
