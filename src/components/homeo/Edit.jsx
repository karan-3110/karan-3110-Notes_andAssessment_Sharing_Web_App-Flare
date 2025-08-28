import React, { useState, useRef } from 'react';
import './Edit.css';
import { useSelector } from 'react-redux';

const Edit = () => {
  const [eim, seteim] = useState(null);
  const [bio, setBio] = useState('');
  const buttref = useRef(null);

  const username = useSelector((state) => state.auth.username);
  

  const imag = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        seteim(reader.result); // store base64
      };
      reader.readAsDataURL(file);
    }
  };

  const pedt = () => {
    buttref.current.click();
  };

  const submitChanges = async () => {
    try {
      const res = await fetch('http://localhost:5000/updateprofile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, profilepic: eim, bio }),
      });

      const data = await res.json();
      alert(data.message);
      window.location.href = '/you';
    } catch (err) {
      console.error('Error updating profile:', err);
    }
  };

  return (
    <>
      <div className="ed">
        <img src={eim} alt='preview' className='imk' width={200} />
        <button className="sele" onClick={pedt}>edit profile</button>
        <input type="file" accept='image/*' ref={buttref} onChange={imag} className='opa' />
        <div className="boi">
          <textarea
            className='boii'
            placeholder='BIO'
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </div>
        <button className="smt" onClick={submitChanges}>submit</button>
      </div>
    </>
  );
};

export default Edit;
