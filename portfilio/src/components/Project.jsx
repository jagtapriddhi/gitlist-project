import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function Project() {
  return (
    <div>
      List of All Project
      <nav>
        <Link to='/PersonalProject'>Personal Project</Link>
        <Link to='/groupProject'>Group Project</Link>
      </nav>                                                          
      <Outlet/>

    </div>
  )
}
