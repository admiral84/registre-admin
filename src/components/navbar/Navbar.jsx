import React from 'react'
import "./navbar.css";
import { Bell } from 'lucide-react';

const Navbar = () => {
  return (
    <div className='navbar-container'>
      <div className='nav-left'>
        <div className='userLetter'>N</div>
        <div className="userName">nasreddine jaouadi</div>
        <div className='notification'>
        <Bell size={22} className='bell' / >
          <span className="badge">5</span>
          </div>


      </div>
      <div className='nav-right'>
        <input type="text" className='search' placeholder='بحث ...'/>
      </div>
    </div>
  )
}

export default Navbar