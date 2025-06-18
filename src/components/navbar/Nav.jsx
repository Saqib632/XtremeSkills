import React from 'react'
import { Link } from 'react-router-dom';
import "./Nav.css";

const Nav = () => {
  return (
    <>
    <div className="navbar">
       <div className="nav-content">
        <div className="logo">
        <Link to="/"><img src="./images/logo.png" alt="logo" /></Link>
        </div>
        <div className="list">
         
          <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/service">Service</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                
            </ul>
                      
        </div>
        <div className="buttons">
            <button className="one">Get Started</button>
            <button className='two'><Link to="/signup">Sign In</Link></button>
        </div>
       </div>

    </div>
    </>
  )
}

export default Nav;
