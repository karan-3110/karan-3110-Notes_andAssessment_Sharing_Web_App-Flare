import React, { useState, useEffect} from 'react';
import './Upload.css';
import { useSelector } from 'react-redux';

const Upload = () => {
  const [open, setOpen] = useState(false);
  const [select, setSelect] = useState('choose service type...');
  const [details, setDetails] = useState('');
  const [pay, setPay] = useState('');
  const [pdf, setPdf] = useState(null);
  const [message, setMessage] = useState('');

  
  const username = useSelector((state) => state.auth.username);
  
  const toggle = () => setOpen(!open);

  const handleSelect = (value) => {
    setSelect(value);
    toggle();
  };

  const reset = () => {
    setDetails('');
    setPay('');
    setPdf(null);
    setSelect('choose service type...');
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Optional: read base64 string
      const reader = new FileReader();
      reader.onloadend = () => {
        setPdf(reader.result); // stores base64 string
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    const url = select === 'assistance' ? 'http://localhost:5000/uploadwork':'http://localhost:5000/uploadnotes';
    const payload = select === 'assistance'?{ username, details, cost: pay}: { username, details, cost: pay, pdf };

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage(data.message);
        reset();
      } else {
        setMessage(data.message || 'Upload failed');
      }
    } catch (error) {
      setMessage('Error uploading ');
      console.error(error);
    }
  };

  useEffect(() => {
          if (message) {
              const timer = setTimeout(() => {
                  setMessage('');
              }, 2000); // adjust the delay (ms) to match your animation
  
              return () => clearTimeout(timer); // cleanup
          }
      }, [message]);

  return (
    <div className="alll">
      <div className="box">
        {select !== 'choose service type...' && (
          <div className="inf">
            <div className="det">Enter details:<br /></div>
            <textarea
              type="text"
              placeholder="details please..."
              className="ib"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
            <div className="pay">
              {select === 'assistance' ? 'Pay:' : 'Price:'}
              <input
                type="number"
                className="pe"
                value={pay}
                onChange={(e) => setPay(e.target.value)}
              />
            </div>
            {select === 'notes selling' && (
              <input
                type="file"
                accept="application/pdf"
                className="file"
                onChange={handleFile}
              />
            )}
            <button className="sub" onClick={handleSubmit}>Submit</button>
          </div>
        )}

        <div className="dropmenu">
          <div className="options">
            <ul>
              <button onClick={() => handleSelect('assistance')} className={`op o ${open ? 'oo' : ''}`}>assistance</button>
              <button onClick={() => handleSelect('notes selling')} className={`op t ${open ? 'tt' : ''}`}>notes selling</button>
            </ul>
          </div>
          <button onClick={toggle} className="menu">{select}</button>
          <div className="msg">{message}</div>
        </div>
      </div>
    </div>
  );
};

export default Upload;
