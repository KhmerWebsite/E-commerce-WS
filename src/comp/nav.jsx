import React from 'react';
import { MdLocalShipping } from "react-icons/md";
import { IoMdSearch } from "react-icons/io";
import { CiLogout } from "react-icons/ci";
import {Link} from 'react-router-dom';
import { FaUserCircle } from "react-icons/fa";

import './nav.css'

const nav = () => {
    let user = localStorage.getItem('USER');
    function signOut() {
    localStorage.clear();
    window.location.href = "/";
  }
    
    return (
        <>
        <div className="header">
            <div className="top_header">
                <div className="icon">
                    <MdLocalShipping />
                </div>
                <div className="info">
                    <p>Free shipping when shopping upto $500</p>
                </div>
            </div>
            <div className="mid_header">
                <div className="logo">
                    <img src="image/logo2.svg" alt="logo" />                  
                </div>

                <div className="search_box">
                    <input type="text" value='' placeholder='search' />
                    <button><IoMdSearch /></button>
                </div>
                <div className="user">
                    <div className="icon">
                        <CiLogout />
                    </div>

                    <div className="btn">
                        <button onClick={signOut}>Logout</button>
                    </div>
                </div>
            </div>
            <div className="last_header">
                <div className="user_login">
                    <div className="icon">
                    <FaUserCircle />
                    </div>    
                    <p>User : {user}</p>  
                </div>
                <div className="nav">
                    <ul>
                        <li><Link to='/' className='link'>Home</Link></li>
                        <li><Link to='/shop' className='link'>Shop</Link></li>
                        <li><Link to='/card' className='link'>Cart</Link></li>
                        <li><Link to='/about' className='link'>About</Link></li>
                        <li><Link to='/contact' className='link'>Contact Us</Link></li>
                        
                    </ul>
                </div>
                <div className="offer">
                    <p>flat of 10% over all Iphone</p>
                </div>
            </div>
        </div>
        </>
    );
};

export default nav;