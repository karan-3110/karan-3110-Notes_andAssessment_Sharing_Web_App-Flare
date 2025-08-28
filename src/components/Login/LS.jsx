import React, { useState, useEffect } from 'react'
import './LS.css'
import { useDispatch } from 'react-redux';
import { loginSuccess, logoutSuccess } from '../redux/authSlice'; // adjust path based on your structure


import emailicon from '../assets/mail.png';
import usericon from '../assets/profile-user.png';
import passicon from '../assets/password.png';
import { useNavigate } from 'react-router';

const LS = () => {
    const [anim, setAnim] = useState(false);
    const [action, setAction] = useState("Login");
    const [username, setusername] = useState('');
    const [password, setpassword] = useState('');
    const [email, setEmail] = useState('');
    const [message, setmessage] = useState('');
    const dispatch = useDispatch();
    const navi=useNavigate();

    const click = (e) => {
        e.preventDefault(); //maintain position
        setAction(action === "Signup" ? "Login" : "Signup");//changes state to login or signup
        setAnim(false);
        setTimeout(() => setAnim(true), 10);
    }


    const response = async (e) => {
        e.preventDefault();

        const url = action === 'Signup' ? 'http://localhost:5000/signup' : 'http://localhost:5000/login';
        const payload = action === 'Signup' ? { username, password, email } : { username, password };

        try {
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            const data = await res.json();
            if (res.ok && action === 'Login' ) {
                setmessage(data.message); 
                
                // 🧠 Update global state using Redux
                dispatch(loginSuccess({ username }));
            
                setTimeout(() => {
                    navi('/home'); // ✅ This preserves Redux store
                  }, 500);
            }
            
            else {
                setmessage(data.message);

                dispatch(logoutSuccess());
                setTimeout(() => {
                    navi('/login'); // ✅ This preserves Redux store
                  }, 500);
            }
        }
        catch (err) {
            setmessage('server error,try again later!',err);
        }
    };

    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => {
                setmessage('');
            }, 2000); // adjust the delay (ms) to match your animation

            return () => clearTimeout(timer); // cleanup
        }
    }, [message]);


    if (action === "Signup") {
        return (
            <div className="c">
                <div className={`container ${anim ? "a" : ""}`}>

                    {/* Login_signup form */}
                    <div className={`title ${anim ? "b" : ""}`}>{action}</div>
                    <div className="inputs">
                        <div className={`input ${anim ? "b" : ""}`} >
                            <img src={usericon} alt="" />
                            <input type='text' placeholder='username' onChange={(e) => setusername(e.target.value)} required />
                        </div>
                        <div className={`input ${anim ? "input b" : ""}`}>
                            <img src={passicon} alt="" />
                            <input type='password' placeholder='password' onChange={(e) => setpassword(e.target.value)} required />
                        </div>
                        {action === 'Signup' ? <div className={`input ${anim ? "b" : ""}`}>
                            <img src={emailicon} alt="" />
                            <input type='email' placeholder='email' onChange={(e) => setEmail(e.target.value)} required />
                        </div> : <div class={anim ? "b" : ""}>forgot password?<a href="link" /*password recovery link*/ >click here</a></div>}

                    </div>

                    {/* buttons */}
                    <div className="button">
                        <button className={`S ${anim ? "e" : ""}`} onClick={response}>{action}</button>
                        {message && <div className="message">{message}</div>}

                    </div>
                </div>
                {action === 'Login' ? <div className={`link ${anim ? "l" : ""}`}>don't have account?<a href='Register' onClick={click}>Register</a></div> :
                    <div className={`link ${anim ? "l" : ""}`}>already have a account?<a href='Login' onClick={click}>Login</a></div>}

            </div>)
    }
    else {
        return (
            <div className="c">
                <div className={`container ${anim ? "aa" : ""}`}>

                    {/* Login_signup form */}
                    <div className={`title ${anim ? "bb" : ""}`}>{action}</div>
                    <div className="inputs">
                        <div className={`input ${anim ? "bb" : ""}`} >
                            <img src={usericon} alt="" />
                            <input type='text' placeholder='username' onChange={(e) => setusername(e.target.value)} required />
                        </div>
                        <div className={`input ${anim ? "bb" : ""}`}>
                            <img src={passicon} alt="" />
                            <input type='password' placeholder='password' onChange={(e) => setpassword(e.target.value)} required />
                        </div>
                        {action === 'Signup' ? <div className={`input ${anim ? "bb" : ""}`}>
                            <img src={emailicon} alt="" />
                            <input type='email' placeholder='email' onChange={(e) => setEmail(e.target.value)} required />
                        </div> : <div class={anim ? "bb" : ""}>forgot password?<a href="link" /*password recovery link*/ >click here</a></div>}

                    </div>

                    {/* buttons */}
                    <div className="button">
                        <button className={`S ${anim ? "e" : ""}`} onClick={response}>{action}</button>
                        {message && <div className={`message ${anim ? "mm" : ""}`}>{message}</div>}
                    </div>
                </div>
                {action === 'Signup' ? <div className={`link ${anim ? "ll" : ""}`}>already have a account?<a href='Login' onClick={click}>Login</a></div> :
                    <div className={`link ${anim ? "ll" : ""}`}>don't have account?<a href='Register' onClick={click}>Register</a></div>}

            </div>)
    }
}


export default LS;

