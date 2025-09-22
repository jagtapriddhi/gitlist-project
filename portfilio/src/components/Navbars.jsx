import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbars() {
  return (
    <div>
      <nav>
        <NavLink to="/home">Home</NavLink>{" | "}
        <NavLink to="/about">About</NavLink>{" | "}
        <NavLink to="/project">Projects</NavLink>{" | "}
        <NavLink to="*">All</NavLink>
      </nav>
    </div>
  )
}
