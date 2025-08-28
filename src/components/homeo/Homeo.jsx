import React, { useState, useEffect } from 'react';
import './Homeo.css';
import { useSelector } from 'react-redux';

const Homeo = () => {
    const [search, setSearch] = useState('');
    const [posts, setPosts] = useState([]);
    const [selectedPost, setSelectedPost] = useState(null); // for modal
    const username = useSelector((state) => state.auth.username);

    useEffect(() => {
        const fetchOtherPosts = async () => {
            try {
                const res = await fetch(`http://localhost:5000/getallposts?username=${username}`, {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' },
                });

                if (res.ok) {
                    const data = await res.json();
                    setPosts(data.posts);
                } else {
                    console.error('Error fetching posts:', res.statusText);
                }
            } catch (error) {
                console.error('Error fetching posts:', error);
            }
        };

        if (username) {
            fetchOtherPosts();
        }
    }, [username]);

    const filteredPosts = posts.filter(post =>
        post.details.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="allo">
            <div className="title">Flare</div>
            <input
                type="text"
                placeholder="Search..."
                className="searchbar"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <div className="posttss">
                {filteredPosts.length > 0 ? (
                    filteredPosts.map((post) => (
                        <div
                            key={post._id}
                            className="post-item"
                            onClick={() => setSelectedPost(post)}
                            style={{ cursor: 'pointer' }}
                        >
                            <h3>{post.details}</h3>
                            <p>Cost: ₹{post.cost}</p>
                            {post.pdf && <p>PDF Available</p>}
                        </div>
                    ))
                ) : (
                    <div>No posts found</div>
                )}
            </div>

            {selectedPost && (
                <div className="modal-overlay" onClick={() => setSelectedPost(null)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h2>{selectedPost.details}</h2>
                        <p>Cost: ₹{selectedPost.cost}</p>
                        {selectedPost.pdf && (
                            <a
                                href={`http://localhost:5000/uploads/${selectedPost.pdf}`}
                                download
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Download PDF
                            </a>
                        )}
                        <div style={{ marginTop: '20px' }}>
                            <strong>Start Chat:</strong>
                            <textarea rows="3" placeholder="Type a message..." />
                            <button style={{ marginTop: '10px' }}>Send</button>
                        </div>
                        <button onClick={() => setSelectedPost(null)} className="close-btn">Close</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Homeo;
