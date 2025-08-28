import React, { useEffect, useState } from 'react'
import './Naav.css'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logoutSuccess } from '../redux/authSlice'

const Naav = () => {
  const logged = useSelector((state) => state.auth.isLoggedIn);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutSuccess());                // 🧠 Update Redux state
    localStorage.removeItem('isLoggedIn');   // 🧽 Clear persisted login
    navigate('/');                      // 🔁 Redirect to About
  };

  return (
    <div className="contt">
      <div className="connt">
        {logged ? (
          <>
            <Link to='/home' className='x'>Home</Link>
            <Link to='/upload' className='x'>Upload</Link>
            <Link to='/you' className='x'>You</Link>
            <button onClick={handleLogout} className='y'>Logout</button>
          </>
        ) : (
          <>
            <Link to='/' className='x1'>About</Link>
            <Link to='/login' className='x'>Login</Link>
          </>
        )}
      </div>
    </div>
  );
}

export default Naav;
