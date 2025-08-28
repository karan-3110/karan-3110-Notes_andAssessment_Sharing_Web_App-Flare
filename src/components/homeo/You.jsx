import React, { useEffect, useState } from 'react';
import './You.css';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import imag from '../assets/ChatGPT Image Apr 13, 2025, 09_48_59 PM.png';

const You = () => {
    const [image, setimage] = useState(null);
    const [bio, setbio] = useState('');
    const [choice, setchoice] = useState('about');
    const [userPosts, setUserPosts] = useState([]);
    const [selectedPost, setSelectedPost] = useState(null);
    const [editDetails, setEditDetails] = useState('');
    const [editCost, setEditCost] = useState('');

    const username = useSelector((state) => state.auth.username);

    useEffect(() => {
        if (!username) return;

        const fetchprofile = async (selectedChoice) => {
            const url = selectedChoice === 'about'
                ? 'http://localhost:5000/getprofile'
                : 'http://localhost:5000/getuserposts';
            try {
                const res = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username }),
                });
                const data = await res.json();
                setimage(imag);
                if (selectedChoice === 'about') {
                    setbio(data.bio);
                } else {
                    setUserPosts(data.posts);
                }
            } catch (error) {
                console.error('Error fetching profile:', error);
            }
        };

        fetchprofile(choice);
    }, [username, choice]);

    const downloadPDF = (base64String) => {
        const byteCharacters = atob(base64String.split(',')[1]);
        const byteArray = new Uint8Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
            byteArray[i] = byteCharacters.charCodeAt(i);
        }

        const blob = new Blob([byteArray], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = 'file.pdf';
        link.click();
    };

    const handleEdit = async () => {
        try {
            const res = await fetch(`http://localhost:5000/editpost/${selectedPost._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ details: editDetails, cost: editCost }),
            });
            const data = await res.json();
            alert(data.message);
            setUserPosts((prevPosts) =>
                prevPosts.map((post) =>
                    post._id === selectedPost._id
                        ? { ...post, details: editDetails, cost: editCost }
                        : post
                )
            );
            setSelectedPost(null);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async () => {
        const confirmDelete = window.confirm("Delete this post?");
        if (!confirmDelete) return;

        try {
            const res = await fetch(`http://localhost:5000/deletepost/${selectedPost._id}`, {
                method: 'DELETE',
            });
            const data = await res.json();
            alert(data.message);
            setUserPosts((prevPosts) =>
                prevPosts.filter((post) => post._id !== selectedPost._id)
            );
            setSelectedPost(null);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <>
            <div className="fulll">
                <div className="profile">
                    <img src={imag} alt='preview' className='im' width={200} /><br />
                    <Link to='/edit' className='edt'>edit</Link>
                    <div className="naam">{username}</div>
                </div>
            </div>

            <div className="ooo">
                <button className='bt' onClick={() => setchoice('about')}>about</button>
                <button className='bt' onClick={() => setchoice('posts')}>posts</button>
            </div>

            {choice === 'about' ? (
                <div className="f1">
                    <div className="bi">
                        <div className="bio">{bio}</div>
                        <div className="rat">ratings</div>
                        <div className="rev">reviews</div>
                    </div>
                </div>
            ) : (
                <div className="f2">
                    <div className="post">
                        <div className="ti">posts by you :-</div>
                        <div className="apal">
                        {userPosts.length > 0 ? (
                            userPosts.map((post) => (
                                <div
                                    key={post._id}
                                    className="each-post"
                                    onClick={() => {
                                        setSelectedPost(post);
                                        setEditDetails(post.details);
                                        setEditCost(post.cost);
                                    }}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <h3>{post.details}</h3>
                                    <p>Cost: ₹{post.cost}</p>
                                    {post.pdf && (
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                downloadPDF(post.pdf);
                                            }}
                                            className="download-btn"
                                        >
                                            Download PDF
                                        </button>
                                    )}
                                </div>
                            ))
                        ) : (
                            <div>No posts yet.</div>
                        )}
                        </div>
                    </div>
                </div>
            )}

            {selectedPost && (
                <div className="modal-overlay" onClick={() => setSelectedPost(null)}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                        <h2>Edit Post</h2>
                        <label>Details:</label>
                        <textarea
                            value={editDetails}
                            onChange={(e) => setEditDetails(e.target.value)}
                        />
                        <label>Cost:</label>
                        <input
                            type="number"
                            value={editCost}
                            onChange={(e) => setEditCost(e.target.value)}
                        />
                        <div className="modal-buttons">
                            <button onClick={handleEdit} className="edit-btn">Save</button>
                            <button onClick={handleDelete} className="delete-btn">Delete</button>
                            <button onClick={() => setSelectedPost(null)}>Close</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default You;
